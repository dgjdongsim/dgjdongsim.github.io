/* 중부산동심 움직이는 로고 (2026-11-29 v3)
   앞면 = 원래 로고 그림을 해·새싹·책·반짝이 층으로 나눠 함께 움직임, 10초마다 한 바퀴 돌며 뒷면 "동심"에서 0.8초 멈춤 */
(function () {
  if (window.__jbLogo) return; window.__jbLogo = 1;
  var V = '4';
  var css = [
    '.jlogo{--s:50px;position:relative;display:block;flex:none;width:var(--s);height:var(--s);perspective:calc(var(--s)*5)}',
    '@media(max-width:600px){.jlogo{--s:42px}}',
    '.jl-tile{position:absolute;inset:0;transform-style:preserve-3d;animation:jlTurn 10s ease-in-out infinite;will-change:transform}',
    '.jl-tile>i,.jl-tile>b,.jl-tile>em{position:absolute;inset:0;display:block;border-radius:28%}',
    '.jl-tile>i{background:#0B1733}',
    '.jl-tile>i:nth-child(1){transform:translateZ(calc(var(--s)*-.03));background:#16295A}',
    '.jl-tile>i:nth-child(2){transform:translateZ(calc(var(--s)*-.06));background:#112149}',
    '.jl-tile>i:nth-child(3){transform:translateZ(calc(var(--s)*-.09));background:#0C1836}',
    '.jl-tile>b{overflow:hidden;background:#031138;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:inset 0 0 0 1px rgba(255,255,255,.06)}',
    '.jl-tile>b img,.jl-tile>b u{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}',
    '.jl-tile>b::after{content:"";position:absolute;z-index:3;top:-20%;bottom:-20%;left:-60%;width:35%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.3),transparent);transform:skewX(-18deg);animation:jlShine 10s linear infinite}',
    '.jl-tile>em{font-style:normal;transform:translateZ(calc(var(--s)*-.12)) rotateY(180deg);backface-visibility:hidden;-webkit-backface-visibility:hidden;background:radial-gradient(120% 90% at 30% 15%,#1D3566 0%,#0D1A3A 60%,#081128 100%);display:flex;align-items:center;justify-content:center;color:#F5B841;font-family:"GmarketSans","Pretendard",sans-serif;font-weight:800;font-size:calc(var(--s)*.34);letter-spacing:-.04em;line-height:1;text-shadow:0 0 calc(var(--s)*.12) rgba(245,184,65,.45)}',
    /* 그림 층 움직임 (모두 같은 4초 박자) */
    '.jl-glow{background:radial-gradient(circle at 49.9% 23.6%,rgba(255,214,110,.55) 0,rgba(255,214,110,.18) 13%,rgba(255,214,110,0) 22%);transform-origin:49.9% 23.6%;animation:jlGlow 2s ease-in-out infinite alternate}',
    '.jl-sun{transform-origin:49.9% 23.6%;animation:jlSun 8s linear infinite}',
    '.jl-plant{transform-origin:49.6% 68.8%;animation:jlSway 2s ease-in-out infinite alternate}',
    '.jl-bookL{transform-origin:49.6% 80%;animation:jlBookL 2s ease-in-out infinite alternate}',
    '.jl-bookR{transform-origin:49.6% 80%;animation:jlBookR 2s ease-in-out infinite alternate}',
    '.jl-spark{animation:jlTw 1s ease-in-out infinite alternate}',
    '.jl-shadow{position:absolute;left:12%;width:76%;bottom:calc(var(--s)*-.16);height:calc(var(--s)*.12);border-radius:50%;background:radial-gradient(closest-side,rgba(18,41,74,.35),rgba(18,41,74,0));animation:jlShadow 10s ease-in-out infinite}',
    /* 회전: 한 바퀴 바로 돌아 나옴 (뒷면은 스쳐 지나감) */
    '@keyframes jlTurn{0%{transform:translateY(0) rotateX(6deg) rotateY(-14deg)}16%{transform:translateY(calc(var(--s)*-.05)) rotateX(-3deg) rotateY(14deg)}32%{transform:translateY(0) rotateX(6deg) rotateY(-14deg)}48%{transform:translateY(calc(var(--s)*-.05)) rotateX(-3deg) rotateY(14deg)}58%{transform:translateY(calc(var(--s)*-.06)) rotateX(0) rotateY(-14deg)}65%,73%{transform:translateY(calc(var(--s)*-.06)) rotateX(0) rotateY(180deg)}80%{transform:translateY(0) rotateX(6deg) rotateY(346deg)}90%{transform:translateY(calc(var(--s)*-.05)) rotateX(-3deg) rotateY(374deg)}100%{transform:translateY(0) rotateX(6deg) rotateY(346deg)}}',
    '@keyframes jlShadow{0%,32%,80%,100%{transform:scale(1);opacity:1}16%,48%,90%{transform:scale(.9);opacity:.8}58%,73%{transform:scale(.85);opacity:.7}}',
    '@keyframes jlShine{0%,81%{left:-60%}91%,100%{left:130%}}',
    '@keyframes jlGlow{from{transform:scale(.85);opacity:.5}to{transform:scale(1.25);opacity:1}}',
    '@keyframes jlSun{to{transform:rotate(360deg)}}',
    '@keyframes jlSway{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}',
    '@keyframes jlBookL{from{transform:rotate(0deg)}to{transform:rotate(-3deg) translateY(-1%)}}',
    '@keyframes jlBookR{from{transform:rotate(3deg) translateY(-1%)}to{transform:rotate(0deg)}}',
    '@keyframes jlTw{from{opacity:.25;transform:scale(.96)}to{opacity:1;transform:scale(1)}}',
    '@media(prefers-reduced-motion:reduce){.jlogo *,.jlogo *::after{animation:none!important}}'
  ].join('\n');
  function run() {
    var imgs = document.querySelectorAll('header.top .brand > img');
    if (!imgs.length) return;
    var st = document.createElement('style'); st.id = 'jlogo-css'; st.textContent = css; document.head.appendChild(st);
    var L = function (k) { return '<img class="jl-' + k + '" src="/images/logo-' + k + '.png?v=' + V + '" alt="" draggable="false">'; };
    imgs.forEach(function (img) {
      var s = document.createElement('span'); s.className = 'jlogo'; s.setAttribute('role', 'img'); s.setAttribute('aria-label', '중부산동심 로고');
      s.innerHTML = '<span class="jl-tile"><i></i><i></i><i></i><em>동심</em><b><u class="jl-glow"></u>' + L('bookL') + L('bookR') + L('plant') + L('spark') + L('sun') + '</b></span><i class="jl-shadow"></i>';
      img.replaceWith(s);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
