const { test } = require("node:test");
const assert = require("node:assert/strict");
const { once } = require("node:events");
const server = require("../server");

test("only the joining browser can control a player and subscribe to that player's room", async t => {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => {
    server.closeAllConnections();
    server.close();
  });
  const base = "http://127.0.0.1:" + server.address().port;
  async function post(path, body, cookie = "") {
    const response = await fetch(base + "/api/" + path, {
      method:"POST", headers:{"content-type":"application/json",cookie}, body:JSON.stringify(body)
    });
    const header = response.headers.get("set-cookie");
    if (header) assert.match(header, /HttpOnly; SameSite=Strict/);
    return {status:response.status, data:await response.json(), cookie:header?.split(";")[0] || cookie};
  }
  const host = await post("room", {name:"겨울"});
  const {room, playerId} = host.data;
  assert.ok(host.cookie);
  const guest = await post("join", {room, name:"여름"});
  assert.notEqual(host.cookie, guest.cookie);
  assert.equal(guest.status, 200);
  assert.equal(guest.data.state.players.length, 2);
  assert.equal(guest.data.state.players[0].clientId, undefined);
  const message = {room, playerId, text:"안녕"};
  assert.equal((await post("chat", message, guest.cookie)).status, 400);
  assert.equal((await post("kick", {...message, targetId:guest.data.playerId}, guest.cookie)).status, 400);
  assert.equal((await post("chat", message, host.cookie)).status, 200);
  const rejoin = await post("join", {room,name:"여름"}, guest.cookie);
  assert.equal(rejoin.data.playerId, guest.data.playerId);
  assert.equal(rejoin.data.state.chat.at(-1).text, "안녕");
  const events = cookie => fetch(base + "/events?" + new URLSearchParams({room,player:playerId}), {headers:{cookie}});
  assert.equal((await events(guest.cookie)).status, 400);
  const stream = await events(host.cookie);
  assert.equal(stream.status, 200);
  await stream.body.cancel();
  assert.equal((await post("leave",{room,playerId},host.cookie)).status, 200);
  assert.equal((await events(host.cookie)).status, 400);
  assert.equal((await fetch(base+"/privacy.js")).status, 200);
  assert.equal((await fetch(base+"/server.js")).status, 404);
});
