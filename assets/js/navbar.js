/* Wspólna nawigacja — nowy glass UI, zachowana logika sesji i uprawnień. */
(()=>{
 const host=document.getElementById('site-navbar'); if(!host)return;
 const page=(location.pathname.split('/').pop()||'home.html').toLowerCase();
 const admin=page==='admin.html', auth=['login.html','register.html','reset-password.html'].includes(page);
 const logo='https://static-cdn.jtvnw.net/jtv_user_pictures/08e1bb79-1557-4e2f-ba28-0937f6eeb71d-profile_image-70x70.png';
 const brand=`<a class="brand" href="home.html" aria-label="BlazePL007 — strona główna"><div class="logo"><img src="${logo}" alt="BlazePL007"></div><div>BLAZEPL007<small>${admin?'ADMIN CONTROL CENTER':'CS2 COMMUNITY TOURNAMENT'}</small></div></a>`;
 const item=(file,label)=>page===file?'':`<a href="${file}">${label}</a>`;
 const faceit=item('faceit.html','FACEIT');
 const links=admin
  ?[item('admin.html','PANEL'),item('home.html','START'),item('teams.html','DRUŻYNY'),item('results.html','WYNIKI'),item('stats.html','STATYSTYKI'),item('info.html','INFO'),item('archive.html','ARCHIWUM'),faceit].join('')
  :[item('home.html','START'),item('bracket.html','DRABINKA'),item('results.html','TERMINARZ I WYNIKI'),item('teams.html','DRUŻYNY'),item('stats.html','STATYSTYKI'),item('info.html','INFORMACJE'),item('archive.html','ARCHIWUM'),faceit].join('');
 host.innerHTML=`<nav class="site-nav ${admin?'admin-nav':auth?'auth-nav':'public-nav'}"><div class="wrap inner">${brand}<button class="nav-toggle" type="button" aria-label="Otwórz menu" aria-expanded="false"><span aria-hidden="true">☰</span></button><div class="navlinks">${links}</div><div class="nav-actions">${admin?'<button class="btn ghost" id="logout" type="button">WYLOGUJ</button>':auth?'<a class="btn ghost" href="home.html">STRONA GŁÓWNA</a>':'<a class="btn" id="accountNavBtn" href="login.html">LOGOWANIE</a><a class="btn ghost hidden" id="adminNavBtn" href="admin.html">ADMIN PANEL</a>'}</div></div></nav>`;
 const toggle=host.querySelector('.nav-toggle'),nav=host.querySelector('.site-nav');
 toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('menu-open');toggle.setAttribute('aria-expanded',String(open));});
 if(admin||auth)return;
 const initAuthNav=()=>{
  const account=host.querySelector('#accountNavBtn'),adminBtn=host.querySelector('#adminNavBtn');
  if(!account||!window.supabase||!window.SUPABASE_URL||!window.SUPABASE_PUBLISHABLE_KEY)return;
  const db=window.supabase.createClient(window.SUPABASE_URL,window.SUPABASE_PUBLISHABLE_KEY,{
   auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,storage:window.localStorage}
  });
  let seq=0;
  const update=async session=>{
   const signed=!!session?.user;
   account.textContent=signed?'KONTO':'LOGOWANIE';
   account.href=signed?'account.html':'login.html';
   account.setAttribute('aria-label',signed?'Przejdź do konta':'Zaloguj się');
   adminBtn.classList.add('hidden');
   const n=++seq;
   if(signed)Promise.resolve().then(async()=>{
    try{const {data,error}=await db.rpc('is_admin_member');if(n===seq&&!error&&data===true)adminBtn.classList.remove('hidden')}catch(_){}
   });
  };
  db.auth.getSession().then(({data,error})=>{if(error)console.warn('Navbar: błąd odczytu sesji.',error);update(data?.session||null)}).catch(error=>console.warn('Navbar: błąd odczytu sesji.',error));
  db.auth.onAuthStateChange((_event,session)=>update(session));
 };
 if(document.readyState==='complete')initAuthNav();
 else window.addEventListener('load',initAuthNav,{once:true});
})();