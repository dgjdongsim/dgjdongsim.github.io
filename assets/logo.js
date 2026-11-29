/* 중부산동심 움직이는 로고 (2026-11-29): 상단 로고 이미지를 같은 그림의 SVG로 바꿔 해·새싹·책장이 살아 움직이게 */
(function () {
  if (window.__jbLogo) return; window.__jbLogo = 1;
  var css = [
    '.jlogo{--s:50px;position:relative;display:block;flex:none;width:var(--s);height:var(--s);perspective:calc(var(--s)*5)}',
    '@media(max-width:600px){.jlogo{--s:42px}}',
    '.jlogo *{box-sizing:border-box}',
    '.jl-tile{position:absolute;inset:0;transform-style:preserve-3d;animation:jlTile 10s ease-in-out infinite;will-change:transform}',
    '.jl-tile>i,.jl-tile>svg,.jl-tile>b{position:absolute;inset:0;display:block;border-radius:28%}',
    '.jl-tile>i{background:#0B1733}',
    '.jl-tile>i:nth-child(1){transform:translateZ(calc(var(--s)*-.03));background:#142650}',
    '.jl-tile>i:nth-child(2){transform:translateZ(calc(var(--s)*-.06));background:#0F1E42}',
    '.jl-tile>i:nth-child(3){transform:translateZ(calc(var(--s)*-.09));background:#0A1634}',
    '.jl-tile>b{overflow:hidden;background:radial-gradient(120% 90% at 30% 15%,#1D3566 0%,#0D1A3A 55%,#081128 100%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.06)}',
    '.jl-tile>b::after{content:"";position:absolute;top:-20%;bottom:-20%;left:-60%;width:35%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.28),transparent);transform:skewX(-18deg);animation:jlShine 10s linear infinite}',
    '.jl-art{transform:translateZ(calc(var(--s)*.08));backface-visibility:hidden;overflow:visible}',
    '.jl-art g{transform-box:fill-box}',
    '.jl-rays{transform-origin:50% 50%;animation:jlSpin 14s linear infinite}',
    '.jl-glow{transform-origin:50% 50%;animation:jlGlow 2.4s ease-in-out infinite alternate}',
    '.jl-plant{transform-origin:50% 100%;animation:jlSway 3.2s ease-in-out infinite alternate}',
    '.jl-leafL{transform-origin:100% 100%;animation:jlLeaf 1.6s ease-in-out infinite alternate}',
    '.jl-leafR{transform-origin:0% 100%;animation:jlLeaf 1.6s ease-in-out .8s infinite alternate}',
    '.jl-pageL{transform-origin:100% 80%;animation:jlPageL 2.6s ease-in-out infinite alternate}',
    '.jl-pageR{transform-origin:0% 80%;animation:jlPageR 2.6s ease-in-out infinite alternate}',
    '.jl-spark{animation:jlTw 1.8s ease-in-out infinite alternate}.jl-spark2{animation-delay:.9s}',
    '.jl-shadow{position:absolute;left:12%;width:76%;bottom:calc(var(--s)*-.16);height:calc(var(--s)*.12);border-radius:50%;background:radial-gradient(closest-side,rgba(18,41,74,.35),rgba(18,41,74,0));animation:jlShadow 10s ease-in-out infinite}',
    '@keyframes jlTile{0%,100%{transform:translateY(0) rotateX(8deg) rotateY(-18deg)}22%{transform:translateY(calc(var(--s)*-.05)) rotateX(-4deg) rotateY(18deg)}44%{transform:translateY(0) rotateX(8deg) rotateY(-18deg)}62%{transform:translateY(calc(var(--s)*-.07)) rotateX(0) rotateY(-18deg)}82%{transform:translateY(calc(var(--s)*-.07)) rotateX(0) rotateY(342deg)}}',
    '@keyframes jlShadow{0%,44%,100%{transform:scale(1);opacity:1}22%{transform:scale(.9);opacity:.8}62%,82%{transform:scale(.8);opacity:.6}}',
    '@keyframes jlShine{0%,60%{left:-60%}80%,100%{left:130%}}',
    '@keyframes jlSpin{to{transform:rotate(360deg)}}',
    '@keyframes jlGlow{from{transform:scale(.8);opacity:.35}to{transform:scale(1.15);opacity:.85}}',
    '@keyframes jlSway{from{transform:rotate(-6deg)}to{transform:rotate(6deg)}}',
    '@keyframes jlLeaf{from{transform:scale(.9)}to{transform:scale(1.08)}}',
    '@keyframes jlPageL{from{transform:scaleX(1) skewY(0)}to{transform:scaleX(.9) skewY(3deg)}}',
    '@keyframes jlPageR{from{transform:scaleX(1) skewY(0)}to{transform:scaleX(.9) skewY(-3deg)}}',
    '@keyframes jlTw{from{opacity:.25}to{opacity:1}}',
    '@media(prefers-reduced-motion:reduce){.jlogo *{animation:none!important}}'
  ].join('\n');
  var svg = '<svg class="jl-art" viewBox="0 0 100 100" aria-hidden="true">' +
    // 해
    '<defs><radialGradient id="jlGlowG"><stop offset="0" stop-color="#FFE08A" stop-opacity=".95"/><stop offset=".55" stop-color="#FFD45C" stop-opacity=".35"/><stop offset="1" stop-color="#FFD45C" stop-opacity="0"/></radialGradient></defs><g class="jl-sunwrap"><circle class="jl-glow" cx="51" cy="24" r="15" fill="url(#jlGlowG)"/>' +
    '<g class="jl-rays" stroke="#F5B841" stroke-width="2.6" stroke-linecap="round">' +
      '<line x1="51" y1="10.5" x2="51" y2="13.5"/><line x1="51" y1="34.5" x2="51" y2="37.5"/><line x1="37.5" y1="24" x2="40.5" y2="24"/><line x1="61.5" y1="24" x2="64.5" y2="24"/>' +
      '<line x1="41.5" y1="14.5" x2="43.6" y2="16.6"/><line x1="58.4" y1="31.4" x2="60.5" y2="33.5"/><line x1="41.5" y1="33.5" x2="43.6" y2="31.4"/><line x1="58.4" y1="16.6" x2="60.5" y2="14.5"/></g>' +
    '<circle cx="51" cy="24" r="6.2" fill="#F5B841"/></g>' +
    // 반짝이
    '<g class="jl-spark" stroke="#F5B841" stroke-width="2" stroke-linecap="round"><line x1="24" y1="50" x2="27" y2="53.5"/><line x1="21" y1="55.5" x2="25" y2="57"/></g>' +
    '<g class="jl-spark jl-spark2" stroke="#F5B841" stroke-width="2" stroke-linecap="round"><line x1="76" y1="50" x2="73" y2="53.5"/><line x1="79" y1="55.5" x2="75" y2="57"/></g>' +
    // 새싹
    '<g class="jl-plant">' +
      '<path d="M50 76 C49 64 50 52 51 42" fill="none" stroke="#F5B841" stroke-width="3.2" stroke-linecap="round"/>' +
      '<g class="jl-leafL"><path d="M49.5 60 C46 50 38 44 29 44 C30 53 38 60 49.5 60 Z" fill="#F5B841"/><path d="M48 58 C43 52 37 48 32 47" fill="none" stroke="#C98A12" stroke-width="1" opacity=".55"/></g>' +
      '<g class="jl-leafR"><path d="M51 50 C53 40 61 33 71 32 C70 42 62 49 51 50 Z" fill="#F7C548"/><path d="M53 48 C57 42 62 37 68 35" fill="none" stroke="#C98A12" stroke-width="1" opacity=".55"/></g>' +
    '</g>' +
    // 책
    '<g class="jl-pageL"><path d="M50 72 C40 66 28 64 15 67 L15 84 C28 81 40 83 50 89 Z" fill="#E9A92E"/><path d="M50 68 C40 62 29 60 19 62 L19 79 C30 77 41 79 50 85 Z" fill="#FCE7B8"/><path d="M50 70 C41 65 31 63 22 64" fill="none" stroke="#E9C27A" stroke-width="1"/></g>' +
    '<g class="jl-pageR"><path d="M50 72 C60 66 72 64 85 67 L85 84 C72 81 60 83 50 89 Z" fill="#E9A92E"/><path d="M50 68 C60 62 71 60 81 62 L81 79 C70 77 59 79 50 85 Z" fill="#FCE7B8"/><path d="M50 70 C59 65 69 63 78 64" fill="none" stroke="#E9C27A" stroke-width="1"/></g>' +
    '</svg>';
  function run() {
    var imgs = document.querySelectorAll('header.top .brand > img');
    if (!imgs.length) return;
    var st = document.createElement('style'); st.id = 'jlogo-css'; st.textContent = css; document.head.appendChild(st);
    imgs.forEach(function (img) {
      var s = document.createElement('span'); s.className = 'jlogo'; s.setAttribute('role', 'img'); s.setAttribute('aria-label', '중부산동심 로고');
      s.innerHTML = '<span class="jl-tile"><i></i><i></i><i></i><b></b>' + svg + '</span><i class="jl-shadow"></i>';
      img.replaceWith(s);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
