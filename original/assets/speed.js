// plays the whole journey by itself and times it, then goes back to the results page
(async () => {
  try { delete sessionStorage.lost; delete sessionStorage.shut; } catch {}
  const wait = ms => new Promise(f => setTimeout(f, ms)), root = document.documentElement, who = window.SPEED, bar = document.createElement('div');
  bar.style.cssText = 'position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:99;background:#23260f;color:#fff6e3;font:500 16px/1.3 system-ui,sans-serif;padding:12px 18px;border-radius:99px;white-space:nowrap'; bar.textContent = 'Loading'; document.body.append(bar);
  const t0 = performance.now(); while (!window.__w && performance.now() - t0 < 90000) await wait(50); const w = window.__w, opened = performance.now() - t0; if (!w) { bar.textContent = 'The 3D did not start'; return; }
  while (root.classList.contains('load') && performance.now() - t0 < 120000) await wait(100); await wait(1500);
  bar.textContent = 'Scrolling the journey'; const D = [], H = root.scrollHeight - innerHeight, T = 26000; let l = performance.now(), s = l;
  await new Promise(ok => { const f = t => { D.push(t - l); l = t; const k = (t - s) / T; scrollTo(0, H * k); k < 1 ? requestAnimationFrame(f) : ok(); }; requestAnimationFrame(t => { l = s = t; requestAnimationFrame(f); }); });
  const q = [...D].sort((a, b) => a - b), at = p => q[Math.min(q.length - 1, Math.floor(q.length * p))], tick = at(.2), sum = D.reduce((a, b) => a + b, 0);
  bar.textContent = 'Timing single pictures'; const c = document.querySelector('#world'), gl = c.getContext('webgl2'), px = new Uint8Array(4), fin = () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px), M = []; w.awake(false); w.stop?.();
  for (const v of [0, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12]) { await w.shot(v, 9, 1); fin(); const A = []; for (let i = 0; i < 14; i++) { const a = performance.now(); w.bench ? w.bench() : w.shot(v, 9 + i / 30, 1); fin(); A.push(performance.now() - a); if (i % 4 === 3) await wait(10); } A.sort((a, b) => a - b); M.push(A[6]); }
  const R = { fps: 1000 * D.length / sum, late: 100 * D.filter(d => d > tick * 1.6).length / D.length, worst: at(.99), work: M.reduce((a, b) => a + b, 0) / M.length, most: Math.max(...M), px: c.width + ' x ' + c.height, open: opened / 1000 };
  let all = {}; try { all = JSON.parse(localStorage.speed || '{}'); } catch {} try { Object.assign(all, JSON.parse(sessionStorage.speed || '{}')); } catch {} try { if (location.hash.length > 2) Object.assign(all, JSON.parse(decodeURIComponent(location.hash.slice(1)))); } catch {} all[who] = R; try { localStorage.speed = JSON.stringify(all); } catch {} window.__speed = R;
  try { sessionStorage.lost = 9; gl.getExtension('WEBGL_lose_context')?.loseContext(); } catch {} // hand the memory back before the next page
  location.href = (who === 'old' ? '../' : '') + 'speed.html#' + encodeURIComponent(JSON.stringify(all));
})();
