/* 중부산동심 방문 통계 (2026-11-29): 네이버 애널리틱스 + 구글 애널리틱스(ID 설정 시)
   내부 접속 제외: 한 번 https://jbdongsim.co.kr/?notrack=1 로 들어오면 그 기기·브라우저는 통계에서 빠짐 (?notrack=0 으로 해제) */
(function () {
  var NAVER_WA = '8c47d739786a28';
  var GA_ID = ''; // 예: 'G-XXXXXXXXXX'
  var off = false;
  try {
    var q = location.search;
    if (/[?&]notrack=1\b/.test(q)) localStorage.setItem('jb-notrack', '1');
    if (/[?&]notrack=0\b/.test(q)) localStorage.removeItem('jb-notrack');
    off = localStorage.getItem('jb-notrack') === '1';
  } catch (e) {}
  window.JBStats = { off: off, track: function (name, params) { if (off) return; try { if (window.gtag && GA_ID) gtag('event', name, params || {}); } catch (e) {} } };
  if (off) { if (/[?&]notrack=1\b/.test(location.search)) setTimeout(function () { alert('이 기기는 이제 홈페이지 통계에서 제외됩니다.'); }, 300); return; }
  function load(src, cb) { var s = document.createElement('script'); s.async = true; s.src = src; if (cb) s.onload = cb; document.head.appendChild(s); }
  // 네이버 애널리틱스
  window.wcs_add = window.wcs_add || {}; window.wcs_add['wa'] = NAVER_WA;
  load('https://wcs.pstatic.net/wcslog.js', function () { if (window.wcs) { try { window.wcs_do(); } catch (e) {} } });
  // 구글 애널리틱스
  if (GA_ID) {
    window.dataLayer = window.dataLayer || []; window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('js', new Date()); gtag('config', GA_ID);
    load('https://www.googletagmanager.com/gtag/js?id=' + GA_ID);
  }
  // 상담으로 이어지는 행동 기록 (전화·카카오 채널·상담 신청서 화면)
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    var h = a.getAttribute('href') || '';
    if (/^tel:/.test(h)) window.JBStats.track('call_click', { number: h.slice(4) });
    else if (/pf\.kakao\.com|kakao/.test(h)) window.JBStats.track('kakao_click', { link: h });
    else if (/contact/.test(h)) window.JBStats.track('contact_open', { from: location.pathname });
  }, true);
})();
