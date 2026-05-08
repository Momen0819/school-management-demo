// shell.js — render admin/parent topbar + sidebar from data attributes on <body>
(function(){
  function html(strings, ...values){ return strings.reduce((a,s,i)=>a+s+(values[i]??''),''); }

  const NAV = [
    { section: 'main', items: [
      { key:'dashboard', i18n:'nav.dashboard', icon:'speedometer2', href:'dashboard.html' }
    ]},
    { section: 'students', label:'nav.students', items: [
      { key:'students',   i18n:'nav.students',   icon:'mortarboard', href:'students-list.html' },
      { key:'enrollment', i18n:'nav.enrollment', icon:'pencil-square', href:'enroll-hub.html' },
      { key:'teachers',   i18n:'nav.teachers',   icon:'person-badge', href:'teachers-list.html' }
    ]},
    { section: 'academic', label:'nav.system', items: [
      { key:'marks',   i18n:'nav.marks',   icon:'clipboard-data', href:'marks-context.html' },
      { key:'reports', i18n:'nav.reports', icon:'file-earmark-bar-graph', href:'reports-hub.html' },
      { key:'system',  i18n:'nav.system',  icon:'sliders', href:'#' }
    ]},
    { section: 'comms', label:'nav.notifications', items: [
      { key:'notifications', i18n:'nav.notifications', icon:'bell', href:'notifications-history.html' },
      { key:'users', i18n:'nav.users', icon:'shield-lock', href:'users.html' }
    ]},
    { section: 'foot', items: [
      { key:'exports',  i18n:'nav.exports',  icon:'download', href:'reports-my-exports.html' },
      { key:'settings', i18n:'nav.settings', icon:'gear', href:'settings-school.html' }
    ]}
  ];

  const PARENT_NAV = [
    { section: 'main', items: [
      { key:'dashboard', i18n:'nav.home', icon:'house-door', href:'dashboard.html' }
    ]},
    { section: 'children', label:'nav.children', items: [
      { key:'child-profile', i18n:'students.profile', icon:'person-badge', href:'child-profile.html' },
      { key:'child-marks', i18n:'nav.marks', icon:'clipboard-data', href:'child-marks.html' },
      { key:'child-reports', i18n:'nav.reports', icon:'file-earmark-bar-graph', href:'child-reports.html' }
    ]},
    { section: 'comms', label:'nav.notifications', items: [
      { key:'notifications', i18n:'nav.bell', icon:'bell', href:'notifications.html' }
    ]}
  ];

  // Map subpages → top-level active nav key
  const ACTIVE_MAP = {
    'dashboard':'dashboard','teacher-dashboard':'dashboard',
    'students-list':'students','student-create':'students','student-edit':'students',
    'student-profile':'students','students-import':'students','students-mass-photos':'students',
    'enroll-hub':'enrollment','enroll-single':'enrollment','enroll-bulk':'enrollment',
    'enroll-rollover':'enrollment','enroll-promote':'enrollment','enroll-transfer':'enrollment','enroll-subjects':'enrollment',
    'teachers-list':'teachers','teacher-edit':'teachers','teacher-assignments':'teachers',
    'marks-context':'marks','marks-grid':'marks','marks-import':'marks','final-degrees':'marks',
    'reports-hub':'reports','report-student-card':'reports','report-class':'reports',
    'report-subject-performance':'reports','report-absence':'reports','report-top-students':'reports',
    'report-failure-list':'reports','report-certificate':'reports','report-transcript':'reports',
    'stages':'system','grades':'system','classes':'system','sections':'system',
    'academic-years':'system','semesters':'system','exams':'system','subjects':'system',
    'subject-edit':'system','lookups':'system',
    'notifications-history':'notifications','notifications-send':'notifications',
    'notifications-settings':'notifications','notifications-templates':'notifications','notifications-template-edit':'notifications',
    'users-list':'users','user-edit':'users','roles-list':'users','policies-list':'users','policy-edit':'users','user-permissions':'users',
    'my-exports':'exports','my-profile':'settings',
    'settings-school':'settings','settings-system':'settings','settings-audit-log':'settings'
  };

  function pageKey(){
    const path = location.pathname;
    const file = path.split('/').pop().replace('.html','') || 'dashboard';
    return ACTIVE_MAP[file] || file;
  }

  function renderAdminShell(){
    const active = pageKey();
    const sidebar = document.createElement('aside');
    sidebar.className = 'sidebar';
    let nav = '';
    NAV.forEach(group=>{
      if(group.label && group.section !== 'main' && group.section !== 'foot'){
        nav += `<div class="nav-section-title" data-i18n="${group.label}"></div>`;
      }
      group.items.forEach(item=>{
        const isActive = active === item.key;
        nav += `<a class="nav-link ${isActive?'active':''}" href="${item.href}">
          <i class="bi bi-${item.icon}"></i><span data-i18n="${item.i18n}"></span>
        </a>`;
      });
      nav += '<div style="height:8px"></div>';
    });

    sidebar.innerHTML = `
      <div class="brand">
        <div class="brand-mark">A</div>
        <div>
          <div class="brand-name" data-i18n="school.name"></div>
          <div class="brand-sub" data-i18n="app.name"></div>
        </div>
      </div>
      <nav>${nav}</nav>
    `;

    const topbar = document.createElement('header');
    topbar.className = 'topbar';
    topbar.innerHTML = `
      <button class="icon-btn drawer-toggle" aria-label="Menu"><i class="bi bi-list" style="font-size:22px"></i></button>
      <div class="global-search">
        <span class="input-icon"><i class="bi bi-search"></i></span>
        <input class="form-control" data-i18n-placeholder="common.searchPh" />
        <span class="kbd-hint kbd">/</span>
      </div>
      <div class="topbar-actions">
        <span class="lang-toggle">
          <button data-lang="ar">عربي</button>
          <button data-lang="en">English</button>
        </span>
        <button class="icon-btn" aria-label="Notifications">
          <i class="bi bi-bell"></i><span class="badge-count">3</span>
        </button>
        <div class="dropdown">
          <button class="profile" data-dropdown>
            <span class="avatar sm x2">MA</span>
            <div>
              <div class="name">Mona A.</div>
              <div class="role" data-i18n="nav.profile"></div>
            </div>
            <i class="bi bi-chevron-down" style="color:var(--c-text-muted)"></i>
          </button>
          <div class="dropdown-menu">
            <a class="dropdown-item" href="my-profile.html"><i class="bi bi-person"></i><span data-i18n="nav.profile"></span></a>
            <a class="dropdown-item" href="change-password.html"><i class="bi bi-key"></i><span data-i18n="change.title"></span></a>
            <div class="dropdown-divider"></div>
            <a class="dropdown-item danger" href="login.html"><i class="bi bi-box-arrow-right"></i>Sign out</a>
          </div>
        </div>
      </div>
    `;

    return { sidebar, topbar };
  }

  function renderParentShell(){
    const active = pageKey();
    const sidebar = document.createElement('aside');
    sidebar.className = 'sidebar parent-sidebar';
    let nav = '';
    PARENT_NAV.forEach(group=>{
      if(group.label && group.section !== 'main'){
        nav += `<div class="nav-section-title" data-i18n="${group.label}"></div>`;
      }
      group.items.forEach(item=>{
        const isActive = active === item.key || active.startsWith(item.key);
        nav += `<a class="nav-link ${isActive?'active':''}" href="${item.href}">
          <i class="bi bi-${item.icon}"></i><span data-i18n="${item.i18n}"></span>
        </a>`;
      });
      nav += '<div style="height:8px"></div>';
    });

    sidebar.innerHTML = `
      <div class="brand">
        <div class="brand-mark" style="background:var(--c-primary);color:#fff">A</div>
        <div>
          <div class="brand-name" data-i18n="school.name"></div>
          <div class="brand-sub" data-i18n="login.parent.welcome"></div>
        </div>
      </div>
      <nav>${nav}</nav>
    `;

    const topbar = document.createElement('header');
    topbar.className = 'topbar';
    topbar.innerHTML = `
      <button class="icon-btn drawer-toggle" aria-label="Menu"><i class="bi bi-list" style="font-size:22px"></i></button>
      <div class="topbar-actions" style="margin-left:auto;margin-inline-start:auto">
        <span class="lang-toggle">
          <button data-lang="ar">عربي</button>
          <button data-lang="en">English</button>
        </span>
        <button class="icon-btn" aria-label="Notifications">
          <i class="bi bi-bell"></i><span class="badge-count">3</span>
        </button>
        <div class="dropdown">
          <button class="profile" data-dropdown>
            <span class="avatar sm x1">MA</span>
            <div>
              <div class="name">Mr. Ali</div>
            </div>
            <i class="bi bi-chevron-down" style="color:var(--c-text-muted)"></i>
          </button>
          <div class="dropdown-menu">
            <a class="dropdown-item" href="my-profile.html"><i class="bi bi-person"></i><span data-i18n="nav.profile"></span></a>
            <div class="dropdown-divider"></div>
            <a class="dropdown-item danger" href="login.html"><i class="bi bi-box-arrow-right"></i>Sign out</a>
          </div>
        </div>
      </div>
    `;

    return { sidebar, topbar };
  }

  function build(){
    const portal = document.body.dataset.portal;
    if(portal === 'admin'){
      const { sidebar, topbar } = renderAdminShell();
      const wrap = document.querySelector('.app');
      if(wrap){
        wrap.prepend(sidebar);
        wrap.insertBefore(topbar, wrap.querySelector('.content'));
      }
      // FAB
      if(!document.querySelector('.fab') && !document.body.dataset.noFab){
        const fab = document.createElement('button');
        fab.className = 'fab';
        fab.innerHTML = '<i class="bi bi-plus-lg"></i>';
        fab.title = 'Quick add';
        fab.addEventListener('click', ()=> location.href = 'student-create.html');
        document.body.appendChild(fab);
      }
    } else if(portal === 'parent'){
      const { sidebar, topbar } = renderParentShell();
      const wrap = document.querySelector('.app');
      if(wrap){
        wrap.prepend(sidebar);
        wrap.insertBefore(topbar, wrap.querySelector('.content'));
      }
    }
    if(window.SMS && window.SMS.applyDom) window.SMS.applyDom();
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', build);
  } else { build(); }
})();
