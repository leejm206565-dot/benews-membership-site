/* [2026-11-24 사장 지시] 홈페이지 미니 상담창(채널톡 형태): 첫 화면 = 인사 + 카카오톡 문의 카드 + 자주 묻는 질문 목록, 질문 누르면 답 화면(뒤로 가기).
 * 답변 문구는 카카오 챗봇(오픈빌더 '브경단' 봇)과 같게 유지한다(benews-membership/챗봇_자동응답_문구.md). [11-24] 가격은 로그인 없이 공개(사장 지시). */
(function () {
  if (window.__bxchat) return; window.__bxchat = 1;
  var KAKAO = 'https://pf.kakao.com/_xkCxkNX/chat', HOME = 'https://membership.openxcorp.co.kr', MY = HOME + '/my.html', LOGO = '/img/favicon-512.png';
  var QA = [
    ["요금제끼리 뭐가 달라요?", "Standard 월 2만원\n기사 주 2회 · 제휴 언론사 동시 보도\n네이버·구글 웹문서 노출\n\nPro 월 5만원\nStandard 혜택 모두 + 기사 횟수 제한 없음\n실물 기자증 · 공연 티켓 2매 · 복지몰\n네이버 뉴스 큰 언론사 신청 (비용 별도)\n\nMax 1년 50만원\nPro 혜택 모두 + 기자 명함 500장\n+ 헬로벨 렌탈 혜택\n\n(모두 VAT 별도)", ["요금제 자세히 보기", HOME + '/pay?p=month']],
    ["제휴 언론사는 어디예요?", "브랜드경제신문에 실린 기사가\n제휴 언론사 300여 곳에도 함께 실려요.\n(올릴 때 '공유'를 '사용'으로 고르면\n같은 분야가 있는 언론사에 실려요.)\n\n예) AI부동산경제신문, 국민언론뉴스,\n한빛일보, 비즈셀미디어\n\n회원은 내 기자실에서\n전체 목록을 볼 수 있어요."],
    ["기사가 네이버·구글에 나와요?", "네, 네이버·구글 검색엔진을 통해\n웹문서 영역에 노출돼요.\n모든 요금제가 같아요.\n노출 여부·시기·순위는\n검색엔진이 정해요.\n\n네이버 '뉴스' 탭에 내려면\nPro·Max 회원이 큰 언론사에\n따로 신청해야 해요(비용 별도).\n신청 방법은 내 기자실에 있어요."],
    ["기사는 어떻게 올려요?", "내 기자실에 나온 아이디로\n브랜드경제신문에 로그인해서 올리면 돼요.\n(브랜드경제신문에서 따로 회원가입하지 마세요.\n직접 가입한 계정은 기자 권한이 없어요.)\n\n올리는 방법은 사진으로 정리해 뒀어요.", ["브랜드경제신문 기사 송출 가이드", HOME + '/guide.html']],
    ["꼭 내 이름으로 써야 해요?", "아니요, 가명도 괜찮아요.\n\n로그인은 실명으로 하고,\n결제 후 기자 계정을 만들 때\n'가명 사용하기'를 누르고\n원하는 이름이나 가게 이름을 적으면 돼요.\n\n가명은 기자 계정을 처음 만들 때만 정할 수 있어요.\n나중에는 가명으로 바꿀 수 없어요.\n\n실명은 저희에게 꼭 알려 주셔야 해요.\n기사의 기자 이름에는 가명이 나와요.\n\n기사에는 이메일도 보여요.\n로그인 이메일 대신\n본명이 없는 기사용 이메일을 적어 주세요.\n없으면 네이버·구글에서 무료로 새로 만들면 돼요.\n\n기자증과 명함(Max)에는\n실명과 가명 중에서 골라 넣을 수 있어요.\n\n내 가게를 알리는 기사는 가명이어도\n기사형 광고(AD)를 골라 주세요.", ["내 기자실 가기", MY]],
    ["기자증 사진은 어떻게 보내요?", "Pro·Max 회원은 내 기자실\n'기자증 발급 신청'에서 보내요.\n\n사진: 증명사진, 가로 300px 이상\n디자인: A·B·C·D 중 선택\n(고르지 않으면 A로 만들어요)", ["내 기자실 가기", MY]],
    ["현금으로 결제할 수 있어요?", "아니요, 멤버십 이용료는\n카드로만 결제할 수 있어요.\n현금(계좌이체)은 안 돼요."],
    ["결제 카드를 바꾸고 싶어요", "내 기자실 → 요금제에서\n'카드 변경'을 누르면 바꿀 수 있어요.", ["내 기자실 가기", MY]],
    ["브랜드대상 문의하기", "브랜드대상 참가 상담을 도와드려요.\n\n국민일보 · 동아일보\nKBSN · Forbes Korea\n\n아래 '카카오톡으로 문의하기'를 누르고\n카톡에 '브랜드대상'이라고 보내 주세요.\n\n나오는 '담당자에게 남기기'를 눌러\n이렇게 남겨 주세요.\n\n① 기업명\n② 담당자 이름\n③ 연락처\n④ 이메일 주소\n⑤ 희망하는 시상식\n\n담당자가 직접 전화드려요.\n남겨 주신 정보는 상담 연락에만 써요.\n\n수상 여부는 주최 측 심사로 정해져요."],   // [2026-11-25 사장 지시]
    ["신문사 창간은 뭐예요?", "개인이나 회사가 내 인터넷 신문사를\n직접 만들어 운영하는 서비스예요.\n\n월 20만원 (VAT 별도)\n창간까지 약 7일 걸려요.", ["신문사 창간 알아보기", HOME + '/openmedia.html']]
  ];
  var F = '"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Malgun Gothic",sans-serif';
  var css = ''
    + '#bxc-btn{position:fixed;right:10px;bottom:calc(20px + env(safe-area-inset-bottom));z-index:70;width:60px;height:60px;border:0;border-radius:50%;background:#0B6B3A;color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 20px rgba(11,107,58,.35),0 2px 6px rgba(0,0,0,.12);cursor:pointer;transition:bottom .2s,transform .15s}'
    + '#bxc-btn:hover{transform:scale(1.06)}#bxc-btn:focus-visible{outline:3px solid #FEE500;outline-offset:3px}#bxc-btn .ic-x{display:none}#bxc-btn[aria-expanded=true] .ic-c{display:none}#bxc-btn[aria-expanded=true] .ic-x{display:block}'
    + '#bxc{position:fixed;right:20px;bottom:calc(92px + env(safe-area-inset-bottom));z-index:71;width:380px;height:min(620px,calc(100vh - 120px));display:flex;flex-direction:column;background:#F4F5F7;border-radius:24px;box-shadow:0 20px 60px rgba(0,0,0,.22),0 2px 8px rgba(0,0,0,.08);overflow:hidden;font-family:' + F + ';color:#1B1D1F;letter-spacing:-.01em;-webkit-font-smoothing:antialiased}'
    + '#bxc[hidden]{display:none}#bxc *{box-sizing:border-box;margin:0}#bxc button{font-family:inherit;letter-spacing:inherit}'
    + '#bxc .bx-top{display:flex;align-items:center;gap:8px;height:60px;padding:0 10px 0 18px;flex:none}'
    + '#bxc .bx-top b{font-size:17px;font-weight:700}#bxc .bx-ib{width:40px;height:40px;border:0;border-radius:12px;background:transparent;color:#5B6067;display:flex;align-items:center;justify-content:center;cursor:pointer}#bxc .bx-ib:hover{background:#E8EAED}#bxc .bx-ib:focus-visible{outline:2px solid #0B6B3A}'
    + '#bxc .bx-sp{flex:1}#bxc .bx-view{flex:1;overflow-y:auto;padding:4px 16px 16px;overscroll-behavior:contain}'
    + '#bxc .bx-hi{padding:6px 4px 18px}#bxc .bx-hi .bx-av{width:52px;height:52px;border-radius:16px;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.1);display:flex;align-items:center;justify-content:center;overflow:hidden;margin-bottom:14px}#bxc .bx-hi .bx-av img{width:40px;height:40px}'
    + '#bxc .bx-hi h2{font-size:22px;font-weight:700;line-height:1.35}#bxc .bx-hi p{margin-top:6px;font-size:15px;color:#5B6067;line-height:1.5}'
    + '#bxc .bx-card{background:#fff;border-radius:18px;box-shadow:0 1px 2px rgba(0,0,0,.06);padding:18px;margin-bottom:12px}'
    + '#bxc .bx-card h3{font-size:15px;font-weight:700}#bxc .bx-card .bx-s{margin-top:4px;font-size:13.5px;color:#7A7F86;display:flex;align-items:center;gap:6px}#bxc .bx-dot{width:7px;height:7px;border-radius:50%;background:#22B14C;flex:none}'
    + '#bxc .bx-kk{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:50px;margin-top:14px;border-radius:14px;background:#FEE500;color:#191919;font-size:16px;font-weight:700;text-decoration:none}#bxc .bx-kk:hover{background:#F5DC00}#bxc .bx-kk:focus-visible{outline:3px solid #0B6B3A;outline-offset:2px}'
    + '#bxc .bx-list{padding:6px 0}#bxc .bx-list h3{padding:12px 18px 6px}'
    + '#bxc .bx-row{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;padding:0 14px 0 18px;border:0;background:none;text-align:left;font-size:15px;font-weight:500;color:#1B1D1F;cursor:pointer;border-top:1px solid #F0F1F3}#bxc .bx-row:first-of-type{border-top:0}#bxc .bx-row span{flex:1;line-height:1.4;padding:12px 0}#bxc .bx-row:hover{background:#F7F8F9}#bxc .bx-row:focus-visible{outline:2px solid #0B6B3A;outline-offset:-2px}#bxc .bx-row svg{color:#A0A5AB;flex:none}'
    + '#bxc .bx-q{align-self:flex-end;margin:4px 0 14px auto;max-width:85%;width:fit-content;padding:11px 15px;border-radius:18px 18px 4px 18px;background:#0B6B3A;color:#fff;font-size:15px;font-weight:600;line-height:1.45}'
    + '#bxc .bx-msg{display:flex;gap:10px;align-items:flex-start}#bxc .bx-msg .bx-av{width:36px;height:36px;border-radius:12px;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.1);display:flex;align-items:center;justify-content:center;flex:none;overflow:hidden}#bxc .bx-msg .bx-av img{width:28px;height:28px}'
    + '#bxc .bx-msg .bx-nm{font-size:13px;font-weight:600;color:#5B6067;margin-bottom:5px}#bxc .bx-bub{background:#fff;border-radius:4px 18px 18px 18px;padding:14px 16px;font-size:15px;line-height:1.6;white-space:pre-line;word-break:keep-all;overflow-wrap:anywhere;box-shadow:0 1px 2px rgba(0,0,0,.06)}'
    + '#bxc .bx-go{display:flex;align-items:center;justify-content:center;gap:4px;margin-top:12px;height:44px;border-radius:12px;background:#EEF6F1;color:#0B6B3A;font-size:14.5px;font-weight:700;text-decoration:none}#bxc .bx-go:hover{background:#E1F0E7}'
    + '#bxc .bx-more{margin-top:20px;text-align:center;font-size:14px;color:#7A7F86}#bxc .bx-more button{margin-top:10px;height:40px;padding:0 16px;border:1px solid #DDE0E4;border-radius:999px;background:#fff;color:#1B1D1F;font-size:14px;font-weight:600;cursor:pointer}#bxc .bx-more button:hover{border-color:#0B6B3A;color:#0B6B3A}'
    + '#bxc .bx-ft{flex:none;padding:10px 16px 14px;background:#F4F5F7}#bxc .bx-ft .bx-kk{margin-top:0}'
    + '@media (max-width:480px){#bxc{left:0;right:0;bottom:0!important;width:auto;height:min(88vh,680px);border-radius:24px 24px 0 0}}'
    + '@media (prefers-reduced-motion:reduce){#bxc-btn{transition:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var SV = function (p, w) { return '<svg width="' + (w || 24) + '" height="' + (w || 24) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; };
  var I_CHAT = '<svg class="ic-c" width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3C6.5 3 2 6.6 2 11c0 2.6 1.6 4.9 4 6.4V21l3.6-2.3c.8.2 1.6.3 2.4.3 5.5 0 10-3.6 10-8s-4.5-8-10-8z"/></svg>';
  var I_X = SV('<path d="M18 6 6 18M6 6l12 12"/>'), I_BACK = SV('<path d="M15 18l-6-6 6-6"/>'), I_R = SV('<path d="M9 18l6-6-6-6"/>', 18);
  var I_KK = '<svg width="20" height="20" viewBox="0 0 24 24" fill="#191919" aria-hidden="true"><path d="M12 3.5C6.8 3.5 2.5 6.8 2.5 10.9c0 2.6 1.8 5 4.4 6.3l-1 3.7c-.1.3.3.6.6.4l4.3-2.9c.4 0 .8.1 1.2.1 5.2 0 9.5-3.3 9.5-7.5S17.2 3.5 12 3.5z"/></svg>';
  var KK = '<a class="bx-kk" href="' + KAKAO + '" target="_blank" rel="noopener" data-cta="chat-kakao">' + I_KK + '카카오톡으로 문의하기</a>';
  var AV = '<img src="' + LOGO + '" alt="" width="40" height="40">';
  var btn = document.createElement('button'); btn.type = 'button'; btn.id = 'bxc-btn'; btn.setAttribute('aria-label', '상담 열기'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'bxc'); btn.dataset.cta = 'chat-open';
  btn.innerHTML = I_CHAT + '<span class="ic-x">' + I_X + '</span>';
  var box = document.createElement('section'); box.id = 'bxc'; box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', '브경단 상담');
  document.body.appendChild(box); document.body.appendChild(btn);
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function home() {
    var rows = QA.map(function (x, i) { return '<button type="button" class="bx-row" data-i="' + i + '" data-cta="chat-q' + (i + 1) + '"><span>' + esc(x[0]) + '</span>' + I_R + '</button>'; }).join('');
    box.innerHTML = '<div class="bx-top"><span class="bx-sp"></span><button type="button" class="bx-ib bx-x" aria-label="상담창 닫기">' + I_X + '</button></div>'
      + '<div class="bx-view"><div class="bx-hi"><div class="bx-av">' + AV + '</div><h2>안녕하세요,<br>브경단입니다.</h2><p>궁금한 것을 눌러 보세요.</p></div>'
      + '<div class="bx-card"><h3>상담원에게 물어보기</h3><p class="bx-s"><span class="bx-dot"></span>평일 10:00~17:30 답변</p>' + KK + '</div>'
      + '<div class="bx-card bx-list"><h3>더 궁금한 것</h3>' + rows + '<a class="bx-row" href="' + HOME + '/#faq" data-cta="chat-faq"><span>기본 질문은 홈페이지 Q&amp;A에서 보기</span>' + I_R + '</a></div></div>';
    bind();
  }
  function answer(i) {
    var x = QA[i], go = x[2] ? '<a class="bx-go" href="' + x[2][1] + '" data-cta="chat-go' + (i + 1) + '">' + esc(x[2][0]) + I_R + '</a>' : '';
    box.innerHTML = '<div class="bx-top"><button type="button" class="bx-ib bx-back" aria-label="질문 목록으로">' + I_BACK + '</button><b>더 궁금한 것</b><span class="bx-sp"></span><button type="button" class="bx-ib bx-x" aria-label="상담창 닫기">' + I_X + '</button></div>'
      + '<div class="bx-view"><p class="bx-q">' + esc(x[0]) + '</p><div class="bx-msg"><div class="bx-av">' + AV + '</div><div style="flex:1;min-width:0"><p class="bx-nm">브경단</p><div class="bx-bub">' + esc(x[1]) + go + '</div></div></div>'
      + '<div class="bx-more"><button type="button" class="bx-back2">다른 질문 보기</button></div></div>'
      + '<div class="bx-ft">' + KK + '</div>';
    bind(); var b = box.querySelector('.bx-back'); if (b) b.focus();
  }
  function bind() {
    box.querySelector('.bx-x').addEventListener('click', function () { open(false); });
    [].forEach.call(box.querySelectorAll('button.bx-row'), function (r) { r.addEventListener('click', function () { answer(+r.dataset.i); }); });
    [].forEach.call(box.querySelectorAll('.bx-back,.bx-back2'), function (b) { b.addEventListener('click', function () { home(); var f = box.querySelector('.bx-row'); if (f) f.focus(); }); });
  }
  function open(on) {
    if (on) home();
    box.hidden = !on; btn.setAttribute('aria-expanded', on ? 'true' : 'false'); btn.setAttribute('aria-label', on ? '상담 닫기' : '상담 열기');
    if (on) { var f = box.querySelector('.bx-kk'); if (f) f.focus(); } else btn.focus();
    small(); place();
  }
  btn.addEventListener('click', function () { open(box.hidden); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) open(false); });
  // 휴대폰: 창이 아래에서 올라오는 시트라 열려 있는 동안 둥근 버튼은 숨김(창 안 X로 닫음)
  var mq = window.matchMedia ? window.matchMedia('(max-width:480px)') : null;
  function small() { btn.style.display = mq && mq.matches && !box.hidden ? 'none' : ''; }
  // 첫 화면 아래쪽 고정 바(#bar, 휴대폰)·맨 위로(#totop) 버튼과 겹치지 않게
  var bar = document.getElementById('bar'), top = document.getElementById('totop');
  function place() {
    var h = bar && !bar.classList.contains('off') && bar.offsetHeight ? bar.offsetHeight : 0;
    if (top && !top.hidden) h += 60;   // 맨 위로(48px)+간격 위로 올림
    btn.style.bottom = 'calc(' + (20 + h) + 'px + env(safe-area-inset-bottom))';
    if (!(mq && mq.matches)) box.style.bottom = 'calc(' + (92 + h) + 'px + env(safe-area-inset-bottom))';
  }
  place(); window.addEventListener('scroll', place, { passive: true }); window.addEventListener('resize', function () { small(); place(); });
  if (window.MutationObserver) { if (bar) new MutationObserver(place).observe(bar, { attributes: true, attributeFilter: ['class'] }); if (top) new MutationObserver(place).observe(top, { attributes: true, attributeFilter: ['hidden'] }); }
})();
