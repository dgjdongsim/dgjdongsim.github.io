/* 중부산동심 움직이는 로고 (2026-11-29 v2): 앞면 = 원래 로고, 돌아가면 뒷면 = "동심" */
(function () {
  if (window.__jbLogo) return; window.__jbLogo = 1;
  var css = [
    '.jlogo{--s:50px;position:relative;display:block;flex:none;width:var(--s);height:var(--s);perspective:calc(var(--s)*5)}',
    '@media(max-width:600px){.jlogo{--s:42px}}',
    '.jl-tile{position:absolute;inset:0;transform-style:preserve-3d;animation:jlTurn 10s ease-in-out infinite;will-change:transform}',
    '.jl-tile>i,.jl-tile>b,.jl-tile>em{position:absolute;inset:0;display:block;border-radius:28%}',
    '.jl-tile>i{background:#0B1733}',
    '.jl-tile>i:nth-child(1){transform:translateZ(calc(var(--s)*-.03));background:#16295A}',
    '.jl-tile>i:nth-child(2){transform:translateZ(calc(var(--s)*-.06));background:#112149}',
    '.jl-tile>i:nth-child(3){transform:translateZ(calc(var(--s)*-.09));background:#0C1836}',
    /* 앞면: 원래 로고 그림 */
    '.jl-tile>b{overflow:hidden;background:#0B1733 url(/assets/icon-192.png) center/cover no-repeat;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:inset 0 0 0 1px rgba(255,255,255,.06)}',
    '.jl-tile>b::after{content:"";position:absolute;top:-20%;bottom:-20%;left:-60%;width:35%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.3),transparent);transform:skewX(-18deg);animation:jlShine 10s linear infinite}',
    /* 뒷면: 동심 */
    '.jl-tile>em{font-style:normal;transform:translateZ(calc(var(--s)*-.12)) rotateY(180deg);backface-visibility:hidden;-webkit-backface-visibility:hidden;background:radial-gradient(120% 90% at 30% 15%,#1D3566 0%,#0D1A3A 60%,#081128 100%);display:flex;align-items:center;justify-content:center;color:#F5B841;font-family:"GmarketSans","Pretendard",sans-serif;font-weight:800;font-size:calc(var(--s)*.34);letter-spacing:-.04em;line-height:1;text-shadow:0 0 calc(var(--s)*.12) rgba(245,184,65,.45)}',
    '.jl-shadow{position:absolute;left:12%;width:76%;bottom:calc(var(--s)*-.16);height:calc(var(--s)*.12);border-radius:50%;background:radial-gradient(closest-side,rgba(18,41,74,.35),rgba(18,41,74,0));animation:jlShadow 10s ease-in-out infinite}',
    '@keyframes jlTurn{0%{transform:translateY(0) rotateX(6deg) rotateY(-14deg)}15%{transform:translateY(calc(var(--s)*-.05)) rotateX(-3deg) rotateY(14deg)}30%{transform:translateY(0) rotateX(6deg) rotateY(-14deg)}42%,58%{transform:translateY(calc(var(--s)*-.06)) rotateX(0) rotateY(180deg)}70%{transform:translateY(0) rotateX(6deg) rotateY(346deg)}85%{transform:translateY(calc(var(--s)*-.05)) rotateX(-3deg) rotateY(374deg)}100%{transform:translateY(0) rotateX(6deg) rotateY(346deg)}}',
    '@keyframes jlShadow{0%,30%,70%,100%{transform:scale(1);opacity:1}15%,85%{transform:scale(.9);opacity:.8}42%,58%{transform:scale(.85);opacity:.7}}',
    '@keyframes jlShine{0%,18%{left:-60%}28%,100%{left:130%}}',
    '@media(prefers-reduced-motion:reduce){.jlogo *{animation:none!important}}'
  ].join('\n');
  function run() {
    var imgs = document.querySelectorAll('header.top .brand > img');
    if (!imgs.length) return;
    var st = document.createElement('style'); st.id = 'jlogo-css'; st.textContent = css; document.head.appendChild(st);
    imgs.forEach(function (img) {
      var s = document.createElement('span'); s.className = 'jlogo'; s.setAttribute('role', 'img'); s.setAttribute('aria-label', '중부산동심 로고');
      s.innerHTML = '<span class="jl-tile"><i></i><i></i><i></i><em>동심</em><b></b></span><i class="jl-shadow"></i>';
      img.replaceWith(s);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
