/* PC 버전으로 보기 (2026-12-01) : 휴대폰·태블릿에서 PC 화면(1280px)으로 보기 전환. 하단 푸터에 버튼, 선택은 기기에 저장 */
(function(){
  if (window.__jbPcView) return; window.__jbPcView = 1;
  var K = 'jb-pcview', on = false;
  try { on = localStorage.getItem(K) === '1'; } catch(e) {}
  var m = document.querySelector('meta[name="viewport"]');
  if (!m) { m = document.createElement('meta'); m.name = 'viewport'; document.head.appendChild(m); }
  var MOBILE = 'width=device-width, initial-scale=1', PC = 'width=1280';
  function apply(){ m.setAttribute('content', on ? PC : MOBILE); }
  apply();
  var coarse = !!(window.matchMedia && matchMedia('(hover:none) and (pointer:coarse)').matches);
  var small = coarse && Math.min(screen.width || 9999, screen.height || 9999) < 1100; /* 2026-12-01 PC(마우스)에서는 버튼 숨김 */
  if (!small && !on) return;
  function add(){
    var f = document.querySelector('footer .wrap') || document.querySelector('footer');
    if (!f || document.getElementById('jbPcView')) return;
    var b = document.createElement('button'); b.type = 'button'; b.id = 'jbPcView';
    b.textContent = on ? '📱 모바일 화면으로 보기' : '🖥 PC 버전으로 보기';
    b.style.cssText = 'display:block;margin:18px auto 0;padding:10px 18px;border:1px solid rgba(255,255,255,.35);border-radius:999px;background:rgba(255,255,255,.08);color:inherit;font:inherit;font-size:14px;font-weight:700;cursor:pointer';
    b.addEventListener('click', function(){ on = !on; try { localStorage.setItem(K, on ? '1' : '0'); } catch(e) {} apply(); location.reload(); });
    f.appendChild(b);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
})();
