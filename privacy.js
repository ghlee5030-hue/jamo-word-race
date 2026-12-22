// Shared by the three standalone builds. All markup and copy come from static game configuration.
function installGamePrivacy(config) {
  const {name, key, services = [], colors, online} = config;
  const email = "rkdgur125@hanmail.net";
  const mail = "mailto:" + email + "?subject=" + encodeURIComponent("[" + name + "] 이용 문의");
  let prefs = {};
  try { prefs = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
  const allowed = id => prefs[id] === true && services.some(s => s.id === id);
  const external = (url, text) => '<a href="' + url + '" target="_blank" rel="noopener noreferrer">' + text + '</a>';
  const pages = {privacy:"개인정보처리방침", terms:"이용약관", settings:services.length ? "광고·기록 설정" : "기록 관리"};
  const contact = '<a href="' + mail + '">' + email + '</a>';
  const serviceList = services.map(s => `<h3>${s.title} · 선택</h3><p>${s.detail} ${external(s.url, s.link)}</p>`).join("");
  const policies = {
    privacy: `
      <p class="intro">${config.summary}</p>
      <h3>이 브라우저에 저장하는 정보</h3>
      <p>${config.local} ${services.length ? "선택한 정보 설정도 이 브라우저에 저장합니다." : ""}
      기록을 이어 보거나 설정을 유지하는 데 사용하며, 초기화하거나 사이트 데이터를 지우면 삭제됩니다. 다른 기기로 자동 이전되지 않습니다.</p>
      ${config.network}
      <h3>접속 및 보안</h3>
      <p>${config.host ? config.host + "에서 페이지를 제공합니다. 연결과 보안을 위해 호스팅 사업자가 IP 주소, 요청 시각, 접속 경로, 브라우저 정보 등을 처리할 수 있습니다. 호스팅 로그는 게임 기록과 별개이며 사업자의 보관 정책을 따릅니다." : "파일로 실행할 때는 게임에 외부 광고나 접속 통계를 사용하지 않습니다."}</p>
      ${serviceList}
      ${services.length ? `<h3>선택 기능과 쿠키</h3><p>처음에는 모두 꺼져 있습니다. 광고·기록 설정에서 각각 허용하거나 철회할 수 있습니다. 거절해도 기본 게임을 이용할 수 있습니다. 기존 쿠키는 브라우저의 사이트 데이터 설정에서 삭제하거나 차단할 수 있습니다. 외부 서비스의 처리 기간과 별도 거부 방법은 각 안내를 확인하세요. 만 14세 미만은 선택 기능을 켜지 말고 보호자와 함께 이용해 주세요.</p>` : ""}
      <h3>열람·정정·삭제·처리 정지 및 문의</h3>
      <p>본인 또는 법정대리인은 ${name} 개인정보 담당자(${contact})에게 요청할 수 있습니다. 메일 주소와 문의 내용은 확인과 답변에 사용하며 처리 후 삭제합니다. 법령상 보관 의무가 있는 경우에는 해당 기간만 보관합니다. 비밀번호나 신분증을 보내지 마세요.</p>
      <p>개인정보 침해 상담: ${external("https://privacy.kisa.or.kr/", "개인정보침해 신고센터")} (118)</p>`,
    terms: `
      <p class="intro">${name}은 회원가입이나 유료 결제 없이 이용하는 게임입니다. 게임 안의 점수와 보상은 현금으로 바꾸거나 거래할 수 없습니다.</p>
      <h3>게임 이용</h3><p>${config.rules} 자동화 도구를 사용한 부정 플레이, 무단 접근, 서비스 방해는 금지합니다. 위반한 경우 필요한 범위에서 이용을 제한할 수 있습니다.</p>
      ${services.some(s => s.ad) ? "<h3>광고</h3><p>선택한 경우 외부 광고가 표시될 수 있습니다. 광고 클릭은 게임 참여나 보상 조건이 아닙니다. 외부 사이트에는 해당 사이트의 정책이 적용됩니다.</p>" : ""}
      <h3>기록과 이용 종료</h3><p>창을 닫으면 이용을 종료할 수 있습니다. 이 기기의 저장 기록은 직접 지울 수 있으며 브라우저 변경, 데이터 삭제 후에는 복구하기 어렵습니다. 이 게임에는 결제·청약철회·환불 대상 상품이 없습니다.</p>
      <h3>변경 및 장애</h3><p>점검이나 장애로 서비스가 중단될 수 있습니다. 중요한 이용 조건의 변경은 적용 전에 게임에서 알립니다. 오류, 이용 제한 이의 또는 피해가 있으면 ${contact}로 발생 시점과 상황을 알려 주세요. 확인 후 복구 가능 여부와 조치 결과를 안내하며, 손해배상은 관련 법령을 따릅니다.</p>
      <h3>콘텐츠 이용</h3><p>게임과 자료의 권리는 각 권리자에게 있습니다. 별도 이용 허락이 표시된 자료는 해당 조건을 따릅니다.</p>`,
    settings: `
      ${services.length ? `<p>선택하지 않아도 플레이할 수 있어요. 만 14세 미만은 선택 기능을 꺼 두세요.</p>
      <form>
        ${services.map(s => `<label><input type="checkbox" name="${s.id}"><strong>${s.title}</strong></label>
          <p>${s.detail} ${external(s.url,s.link)}</p>`).join("")}
        <p>변경하면 게임을 다시 불러옵니다. 이미 저장된 외부 쿠키는 브라우저 설정에서 삭제해 주세요.</p>
        <div class="actions"><button type="button" data-deny>모두 거절</button><button type="submit">선택 저장</button></div>
      </form>` : ""}
      <h3>이 기기의 게임 기록</h3><p>${config.local} 초기화하면 이 게임의 저장 정보${services.length ? "와 선택 설정" : ""}만 지워집니다. 다른 서비스의 기록은 유지됩니다.${online ? " 연결 확인용 쿠키는 브라우저 세션이 끝나거나 사이트 데이터를 삭제하면 사라집니다." : ""}</p>
      <button data-reset>게임 기록 초기화</button>
      <h3>오류 신고 및 개인정보 문의</h3><p>${contact}</p>`,
    confirm: `<h3>저장 기록을 지울까요?</h3><p>이 브라우저의 ${name} 기록과 설정이 삭제됩니다. 복구할 수 없습니다. 다른 탭에서 열린 게임은 먼저 닫아 주세요.${online ? " 이미 전달된 채팅과 다른 참가자 기기의 기록은 지워지지 않습니다." : ""}</p>
      <div class="actions"><button data-tab="settings">취소</button><button class="danger" data-erase>삭제하고 다시 시작</button></div>`
  };
  const host = document.createElement("div");
  document.body.append(host);
  const root = host.attachShadow({mode:"open"});
  root.innerHTML = `<style>
    :host{--accent:${colors[0]};--tint:${colors[1]};color-scheme:light}
    *{box-sizing:border-box;letter-spacing:0}
    dialog{width:min(560px,calc(100% - 24px));max-width:none;max-height:90vh;max-height:90dvh;padding:0;border:0;border-radius:12px;
      color:#182d33;background:white;font:16px/1.6 system-ui,sans-serif;word-break:keep-all;overflow-wrap:anywhere}
    dialog[open]{display:flex;flex-direction:column}
    dialog::backdrop{background:#0c1629a8}
    header,nav,.actions,label{display:flex;align-items:center;gap:8px}
    header{padding:14px 18px 0;justify-content:space-between;color:var(--accent)}
    button,input{cursor:pointer}
    button{border:1px solid var(--accent);color:var(--accent);background:white;font:inherit;font-size:14px;font-weight:700;padding:8px 10px;border-radius:7px}
    button:hover,button[aria-pressed=true]{background:var(--tint)}
    header button{border:0;font-size:24px;line-height:1;padding:5px 8px}
    nav{border-bottom:1px solid #cfdade;padding:10px 12px;gap:2px;flex-wrap:wrap}
    nav button{border:none;padding:7px 6px;flex:auto}
    article{overflow:auto;overscroll-behavior:contain;padding:16px 21px 24px}
    h3,label{font-size:17px;margin:20px 0 6px}h3:first-child{margin-top:0}
    p{margin:0 0 10px}a{color:var(--accent);text-underline-offset:3px}
    .intro{padding:12px;background:var(--tint);border-radius:6px}
    input{width:20px;height:20px;accent-color:var(--accent);margin:0}
    .actions{flex-wrap:wrap;margin:14px 0}.actions button{flex:auto}
    .danger{color:#a32321;border-color:currentColor}
    small{color:#506168;display:block;margin-top:22px}
    [role=status]:not(:empty){padding:10px 18px;background:#fff1e3;color:#8b3115}
    @media(max-width:370px){nav{padding:6px}nav button{padding:6px 3px;font-size:13px}article{padding:12px 14px}}
  </style>
  <dialog aria-label="${name} 이용 안내"><header><strong>${name}</strong><button aria-label="닫기" title="닫기" data-close>×</button></header>
    <nav>${Object.entries(pages).map(([id, title])=>`<button data-tab="${id}">${title}</button>`).join("")}</nav>
    <article tabindex="0"></article><div role="status"></div></dialog>`;
  const dialog = root.querySelector("dialog");
  const article = root.querySelector("article");
  const status = root.querySelector("[role=status]");
  const tabs = root.querySelectorAll("nav button");
  function open(id) {
    status.textContent = "";
    for (const tab of tabs) tab.setAttribute("aria-pressed", String(tab.dataset.tab === (id === "confirm" ? "settings" : id)));
    article.innerHTML = policies[id] + (id === "privacy" || id === "terms" ? "<small>시행일 2026년 12월 23일</small>" : "");
    for (const input of article.querySelectorAll("input")) input.checked = allowed(input.name);
    if (!dialog.open) {
      config.open?.();
      dialog.showModal();
    }
    article.scrollTop = 0;
    if (id === "confirm") article.querySelector("button").focus();
  }
  function change(erase, enabled = []) {
    if (config.busy?.()) {
      status.textContent = "방에서 나온 뒤 다시 시도해 주세요.";
      return;
    }
    try {
      if (erase) {
        for (const item of [...config.keys, key]) localStorage.removeItem(item);
      } else {
        localStorage.setItem(key, JSON.stringify(Object.fromEntries(enabled.map(k => [k,true]))));
      }
      config.restart?.(erase);
      location.reload();
    } catch {
      status.textContent = "브라우저 저장소에 접근할 수 없어요. 사이트 데이터 설정을 확인해 주세요.";
    }
  }
  dialog.addEventListener("click", event => {
    const data = event.target.dataset;
    if (data.tab) open(data.tab);
    if ("close" in data) dialog.close();
    if ("deny" in data) change(false);
    if ("reset" in data) open("confirm");
    if ("erase" in data) change(true);
  });
  dialog.onsubmit = event => {
    event.preventDefault();
    change(false, [...new FormData(event.target).keys()]);
  };
  dialog.onclose = () => config.close?.();
  dialog.onkeydown = event => event.stopPropagation();
  for (const row of document.querySelectorAll("[data-policy-links]")) {
    for (const [id,title] of Object.entries(pages)) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = title;
      button.onclick = () => open(id);
      row.append(button);
    }
  }
  return {allowed, open, get visible(){return dialog.open;}};
}
