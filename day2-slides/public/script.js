(() => {
  const STORAGE_KEY = 'workshop-night-mode';

  function createStyle() {
    if (document.getElementById('night-mode-styles')) return;
    const css = `
      .night-mode, .night-mode body {
        background: #0b0f1a !important;
        color: #e6eef8 !important;
      }
      .night-mode .slide, .night-mode .content {
        background: transparent !important;
        color: inherit !important;
      }
      .night-mode pre, .night-mode code {
        background: #071024 !important;
        color: #dbe9ff !important;
      }
      .night-mode a { color: #9bd1ff !important; }
      #night-toggle-btn {
        position: fixed;
        right: 16px;
        bottom: 18px;
        z-index: 9999;
        width: 44px;
        height: 44px;
        border-radius: 22px;
        background: rgba(0,0,0,0.6);
        color: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 20px;
        cursor: pointer;
        backdrop-filter: blur(4px);
        border: 1px solid rgba(255,255,255,0.06);
      }
      #night-toggle-btn:hover { transform: scale(1.03); }
    `;
    const s = document.createElement('style');
    s.id = 'night-mode-styles';
    s.appendChild(document.createTextNode(css));
    document.head.appendChild(s);
  }

  function setNightMode(on) {
    createStyle();
    if (on) document.documentElement.classList.add('night-mode');
    else document.documentElement.classList.remove('night-mode');
    try { localStorage.setItem(STORAGE_KEY, on ? '1' : '0'); } catch (e) {}
  }

  function toggleNightMode() {
    const on = document.documentElement.classList.toggle('night-mode');
    try { localStorage.setItem(STORAGE_KEY, on ? '1' : '0'); } catch (e) {}
    return on;
  }

  function createToggle() {
    if (document.getElementById('night-toggle-btn')) return;
    const btn = document.createElement('button');
    btn.id = 'night-toggle-btn';
    btn.title = 'Toggle night mode';
    btn.innerText = '☾';
    btn.addEventListener('click', () => toggleNightMode());
    document.body.appendChild(btn);
  }

  // Small teaching helpers exposed globally
  function changeText(selector, text) {
    try { document.querySelector(selector).textContent = text; } catch (e) {}
  }

  function highlight(selector) {
    const el = document.querySelector(selector);
    if (!el) return;
    const prev = el.style.boxShadow;
    el.style.transition = 'box-shadow 200ms ease-in-out';
    el.style.boxShadow = '0 6px 20px rgba(155,209,255,0.24)';
    setTimeout(() => { el.style.boxShadow = prev || ''; }, 1200);
  }

  // Restore preference or follow system
  function init() {
    createStyle();
    createToggle();
    let pref = null;
    try { pref = localStorage.getItem(STORAGE_KEY); } catch (e) {}
    if (pref === '1') setNightMode(true);
    else if (pref === '0') setNightMode(false);
    else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) setNightMode(true);
  }

  window.toggleNightMode = toggleNightMode;
  window.setNightMode = setNightMode;
  window.changeText = changeText;
  window.highlightElement = highlight;

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
