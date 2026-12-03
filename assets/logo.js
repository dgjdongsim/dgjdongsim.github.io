/* 동광주동심 움직이는 로고 (2026-12-03 dgj1)
   빛고을(光) 해돋이: 청록 판 위로 해·새싹·무등산 두 겹 능선·반짝이가 서로 다른 높이에 떠 있음.
   움직임은 동광주동심 로고와 같은 13초 주기(좌우 흔들림 → 한 바퀴, 뒷면 "동심" 0.8초 멈춤). */
(function () {
  if (window.__jbLogo) return; window.__jbLogo = 1;
  var V = 'dgj1';
  var css = [
    '.jlogo{--s:50px;position:relative;display:block;flex:none;width:var(--s);height:var(--s);perspective:calc(var(--s)*4.4)}',
    '@media(max-width:600px){.jlogo{--s:42px}}',
    '.jlogo span,.jlogo i,.jlogo b,.jlogo em,.jlogo img{position:absolute;left:0;top:0;width:100%;height:100%;display:block}',
    'header.top .brand .jlogo span,header.top .brand .jlogo i,header.top .brand .jlogo b,header.top .brand .jlogo em,header.top .brand .jlogo img,header.top .brand .jlogo u{margin:0!important;padding:0!important;max-width:none!important;min-height:0!important;object-fit:fill!important;white-space:normal}',
    'header.top .brand .jlogo img{width:100%!important;height:100%!important;border-radius:0!important;box-shadow:none!important}',
    '.jl-tile,.jl-orb{transform-style:preserve-3d}',
    '.jl-tile{transform:rotateX(9deg) rotateY(-28deg);animation:jlTurn 13s ease-in-out infinite;will-change:transform}',
    /* 판 두께 */
    '.jl-tile>i{border-radius:26%;background:#073646}',
    '.jl-tile>i:nth-child(1){transform:translateZ(calc(var(--s)*-.02));background:#13737A}',
    '.jl-tile>i:nth-child(2){transform:translateZ(calc(var(--s)*-.04));background:#106570}',
    '.jl-tile>i:nth-child(3){transform:translateZ(calc(var(--s)*-.06));background:#0D5763}',
    '.jl-tile>i:nth-child(4){transform:translateZ(calc(var(--s)*-.08));background:#0A4956}',
    '.jl-tile>i:nth-child(5){transform:translateZ(calc(var(--s)*-.10));background:#083C49}',
    '.jl-tile>i:nth-child(6){transform:translateZ(calc(var(--s)*-.12));background:linear-gradient(135deg,#0F5E66,#052A36)}',
    /* 앞판: 바탕만 (그림은 따로 떠 있음) */
    '.jl-face{border-radius:26%;overflow:hidden;background:linear-gradient(135deg,#1A9A8C 0%,#0D5E66 55%,#073646 100%);backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:inset 0 0 0 1px rgba(255,255,255,.28),inset 0 calc(var(--s)*.03) calc(var(--s)*.06) rgba(255,255,255,.12)}',
    '.jl-face::before{content:"";position:absolute;left:18%;right:18%;top:78%;height:9%;border-radius:50%;background:rgba(0,0,0,.38);filter:blur(1px)}',
    '.jl-face::after{content:"";position:absolute;top:-20%;bottom:-20%;left:-60%;width:24%;background:rgba(255,255,255,.2);transform:skewX(-18deg);animation:jlShine 13s linear infinite}',
    '.jl-glow{border-radius:50%;background:radial-gradient(circle at 49.9% 23.6%,rgba(255,214,110,.5) 0,rgba(255,214,110,.16) 13%,rgba(255,214,110,0) 22%);transform-origin:49.9% 23.6%;animation:jlGlow 2.6s ease-in-out infinite alternate}',
    /* 뒷면 */
    '.jl-back{font-style:normal;border-radius:26%;transform:translateZ(calc(var(--s)*-.122)) rotateY(180deg);backface-visibility:hidden;-webkit-backface-visibility:hidden;background:radial-gradient(120% 90% at 30% 15%,#178A80 0%,#0B4E5A 60%,#06303E 100%);display:flex!important;align-items:center;justify-content:center;color:#F5B841;font-family:"GmarketSans","Pretendard",sans-serif;font-weight:800;font-size:calc(var(--s)*.34);letter-spacing:-.04em;line-height:1;text-shadow:0 0 calc(var(--s)*.12) rgba(245,184,65,.45)}',
    /* 떠 있는 그림 층 */
    '.jl-tile img{pointer-events:none;backface-visibility:hidden;-webkit-backface-visibility:hidden;filter:drop-shadow(0 calc(var(--s)*.025) calc(var(--s)*.02) rgba(0,0,0,.45))}',
    '.jl-mtB,.jl-mtF{transform-origin:50% 80%}',
    '.jl-mtB{transform:translateZ(calc(var(--s)*.05));animation:jlMtB 4.5s ease-in-out infinite alternate}',
    '.jl-mtF{transform:translateZ(calc(var(--s)*.09));animation:jlMtF 3.6s ease-in-out infinite alternate}',
    '.jl-plant{transform-origin:50% 58.6%;transform:translateZ(calc(var(--s)*.16));animation:jlSway 4s ease-in-out infinite alternate}',
    '.jl-spark{transform:translateZ(calc(var(--s)*.12));animation:jlTw 1.3s ease-in-out infinite alternate}',
    '.jl-orb{transform:translateZ(calc(var(--s)*.2));animation:jlOrb 8s linear infinite}',
    '.jl-sunw{transform:translateZ(calc(var(--s)*.035));animation:jlCt 8s linear infinite;transform-style:preserve-3d}',
    '.jl-sun{transform-origin:49.9% 23.6%;animation:jlSun 10.5s linear infinite}',
    '.jl-shadow{left:10%!important;top:auto!important;width:80%!important;bottom:calc(var(--s)*-.17);height:calc(var(--s)*.14)!important;border-radius:50%;background:radial-gradient(closest-side,rgba(7,54,70,.4),rgba(7,54,70,0));animation:jlShadow 13s ease-in-out infinite}',
    /* 회전: 희망교육과 같은 큰 흔들림 + 한 바퀴, 뒷면에서 0.8초 멈춤 */
    '@keyframes jlTurn{0%{transform:translateY(0) rotateX(9deg) rotateY(-28deg)}18.4%{transform:translateY(calc(var(--s)*-.05)) rotateX(-6deg) rotateY(28deg)}36.7%{transform:translateY(0) rotateX(9deg) rotateY(-28deg)}53%{transform:translateY(calc(var(--s)*-.05)) rotateX(-6deg) rotateY(28deg)}64.2%,70.4%{transform:translateY(calc(var(--s)*-.08)) rotateX(0deg) rotateY(180deg)}83.7%{transform:translateY(calc(var(--s)*-.08)) rotateX(0deg) rotateY(388deg)}100%{transform:translateY(0) rotateX(9deg) rotateY(332deg)}}',
    '@keyframes jlShadow{0%,36.7%,100%{transform:scale(1);opacity:1}18.4%,53%{transform:scale(.88);opacity:.75}64.2%,83.7%{transform:scale(.8);opacity:.6}}',
    '@keyframes jlShine{0%,82%{left:-60%}96%,100%{left:130%}}',
    '@keyframes jlGlow{from{transform:scale(.85);opacity:.5}to{transform:scale(1.25);opacity:1}}',
    '@keyframes jlSun{to{transform:rotate(360deg)}}',
    '@keyframes jlOrb{from{transform:translateZ(calc(var(--s)*.2)) rotateY(0deg)}to{transform:translateZ(calc(var(--s)*.2)) rotateY(360deg)}}',
    '@keyframes jlCt{from{transform:translateZ(calc(var(--s)*.035)) rotateY(0deg)}to{transform:translateZ(calc(var(--s)*.035)) rotateY(-360deg)}}',
    '@keyframes jlSway{from{transform:translateZ(calc(var(--s)*.16)) rotate(-7deg)}to{transform:translateZ(calc(var(--s)*.16)) rotate(7deg)}}',
    '@keyframes jlMtB{from{transform:translateZ(calc(var(--s)*.05)) translateY(0)}to{transform:translateZ(calc(var(--s)*.05)) translateY(calc(var(--s)*-.012))}}',
    '@keyframes jlMtF{from{transform:translateZ(calc(var(--s)*.09)) scale(1)}to{transform:translateZ(calc(var(--s)*.09)) scale(1.03)}}',
    '@keyframes jlTw{from{opacity:.25;transform:translateZ(calc(var(--s)*.12)) scale(.96)}to{opacity:1;transform:translateZ(calc(var(--s)*.12)) scale(1)}}',
    '@media(prefers-reduced-motion:reduce){.jlogo *,.jlogo *::after{animation:none!important}}'
  ].join('\n');
  function run() {
    var imgs = document.querySelectorAll('header.top .brand > img');
    if (!imgs.length) return;
    var st = document.createElement('style'); st.id = 'jlogo-css'; st.textContent = css; document.head.appendChild(st);
    var L = function (k) { return '<img class="jl-' + k + '" src="/images/logo-' + k + '.png?v=' + V + '" alt="" draggable="false">'; };
    imgs.forEach(function (img) {
      var s = document.createElement('span'); s.className = 'jlogo'; s.setAttribute('role', 'img'); s.setAttribute('aria-label', '동광주동심 로고');
      s.innerHTML = '<span class="jl-tile"><i></i><i></i><i></i><i></i><i></i><i></i><em class="jl-back">동심</em>'
        + '<b class="jl-face"><u class="jl-glow"></u></b>'
        + L('mtB') + L('mtF') + L('spark') + L('plant')
        + '<span class="jl-orb"><span class="jl-sunw">' + L('sun') + '</span></span>'
        + '</span><i class="jl-shadow"></i>';
      img.replaceWith(s);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
