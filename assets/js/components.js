// components.js — small helpers for layout, tweaks, common pieces
(function(){
  function $(s, r){ return (r||document).querySelector(s); }
  function $$(s, r){ return Array.from((r||document).querySelectorAll(s)); }

  // Sidebar drawer
  function setupDrawer(){
    const toggles = $$('.drawer-toggle');
    const sidebar = $('.sidebar');
    if(!sidebar) return;
    let backdrop = $('.sidebar-backdrop');
    if(!backdrop){
      backdrop = document.createElement('div');
      backdrop.className = 'sidebar-backdrop';
      document.body.appendChild(backdrop);
    }
    function open(){ sidebar.classList.add('open'); backdrop.classList.add('show'); }
    function close(){ sidebar.classList.remove('open'); backdrop.classList.remove('show'); }
    toggles.forEach(t=> t.addEventListener('click', open));
    backdrop.addEventListener('click', close);
  }

  // Profile dropdown
  function setupDropdowns(){
    document.body.addEventListener('click', e=>{
      const trigger = e.target.closest('[data-dropdown]');
      if(trigger){
        const dd = trigger.closest('.dropdown');
        if(dd){
          const wasOpen = dd.classList.contains('open');
          $$('.dropdown.open').forEach(d=>d.classList.remove('open'));
          if(!wasOpen) dd.classList.add('open');
        }
        e.stopPropagation();
        return;
      }
      if(!e.target.closest('.dropdown-menu')) {
        $$('.dropdown.open').forEach(d=>d.classList.remove('open'));
      }
    });
  }

  // Tabs
  function setupTabs(){
    document.body.addEventListener('click', e=>{
      const tab = e.target.closest('.tabs .tab');
      if(!tab) return;
      const tabs = tab.parentElement;
      tabs.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.dataset.target;
      if(target){
        const wrap = tabs.parentElement;
        wrap.querySelectorAll(':scope > .tab-pane').forEach(p=>p.classList.add('hidden'));
        const pane = wrap.querySelector(':scope > .tab-pane[data-pane="'+target+'"]');
        if(pane) pane.classList.remove('hidden');
      }
    });
  }

  // Tweak panel — primary color + dark mode
  function buildTweakPanel(){
    if (window.location.pathname.includes('login') ||
        window.location.pathname.includes('forgot') ||
        window.location.pathname.includes('reset') ||
        window.location.pathname.includes('access-denied')) return;
    const panel = document.createElement('div');
    panel.className = 'tweak-panel';
    const isParent = document.body.classList.contains('theme-parent');
    panel.innerHTML = `
      <span class="text-muted" data-i18n="tweak.theme">Theme</span>
      <span class="tweak-swatch" data-c="navy"   style="background:#1E3A8A" title="Navy"></span>
      <span class="tweak-swatch" data-c="teal"   style="background:#0F766E" title="Teal"></span>
      <span class="tweak-swatch" data-c="indigo" style="background:#4338CA" title="Indigo"></span>
      <span class="tweak-swatch" data-c="rose"   style="background:#BE185D" title="Rose"></span>
      <span style="width:1px;height:18px;background:var(--c-border)"></span>
      <label class="form-switch">
        <input type="checkbox" id="tweak-dark"><span class="switch-track"></span>
        <span class="text-muted" data-i18n="tweak.dark">Dark</span>
      </label>
    `;
    document.body.appendChild(panel);
    const t = (window.SMS && window.SMS.getTheme()) || {};
    const initial = t.primary || (isParent ? 'teal' : 'navy');
    panel.querySelectorAll('.tweak-swatch').forEach(s=>{
      s.classList.toggle('active', s.dataset.c === initial);
      s.addEventListener('click', ()=>{
        panel.querySelectorAll('.tweak-swatch').forEach(x=>x.classList.remove('active'));
        s.classList.add('active');
        window.SMS.setTheme({ primary: s.dataset.c });
      });
    });
    const dark = panel.querySelector('#tweak-dark');
    dark.checked = !!t.dark;
    dark.addEventListener('change', ()=> window.SMS.setTheme({ dark: dark.checked }));
  }

  // Avatar helpers
  function avatarFor(student, size){
    const initials = (student.nameEn || '').split(/\s+/).map(p=>p[0]).slice(0,2).join('').toUpperCase();
    const cls = `avatar ${size||''} ${student.avatar||'x1'}`.trim();
    return `<span class="${cls}">${initials}</span>`;
  }

  // Toast
  function toast(msg, kind){
    let stack = document.querySelector('.toast-stack');
    if(!stack){ stack = document.createElement('div'); stack.className = 'toast-stack'; document.body.appendChild(stack); }
    const el = document.createElement('div');
    el.className = `toast ${kind||''}`;
    el.innerHTML = `<i class="bi bi-info-circle"></i><span>${msg}</span>`;
    stack.appendChild(el);
    setTimeout(()=>{ el.style.opacity = 0; el.style.transform = 'translateY(-6px)'; el.style.transition = 'all .2s'; }, 4500);
    setTimeout(()=> el.remove(), 5000);
  }

  document.addEventListener('DOMContentLoaded', ()=>{
    setupDrawer();
    setupDropdowns();
    setupTabs();
    buildTweakPanel();
  });

  window.SMS = Object.assign(window.SMS || {}, {
    avatarFor, toast, $, $$
  });
})();
