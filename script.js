document.documentElement.classList.add('js');
const menu = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
const setMenu = open => {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  links.classList.toggle('open', open);
};
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
const reveal = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries, obs) => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
  }), { threshold: 0.09 });
  reveal.forEach(el => observer.observe(el));
  const navObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        links.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.hash === '#' + entry.target.id));
      }
    }
  }, { rootMargin: '-25% 0px -55% 0px' });
  document.querySelectorAll('main section[id]').forEach(el => navObserver.observe(el));
} else reveal.forEach(el => el.classList.add('visible'));
document.getElementById('year').textContent = new Date().getFullYear();
const projects = {
  upzyne: {name:'Upzyne CRM',description:'Led the end-to-end Android development of a CRM application for lead management, sales pipelines, customer communication and dashboard analytics.',contributions:['Developed role-based authentication, secure token-based login and multi-user access.','Integrated Google Maps for location tagging and visit tracking.','Implemented Firebase Cloud Messaging for push notifications and real-time updates.','Used Retrofit, coroutines and Room to build a reliable data layer.','Integrated Razorpay payments.'],tech:['Kotlin','MVVM','Retrofit','Coroutines','Room','Google Maps','Firebase','Razorpay']},
  pacific: {name:'Pacific Connect',description:'A B2B marketplace application supporting recruiters with subscription-based hiring workflows.',contributions:['Developed job posting, candidate application tracking and interview scheduling.','Automated subscription expiry and notification reminders using WorkManager.','Implemented resume preview, shortlisting and rejection workflows with push notifications.'],tech:['Kotlin','MVVM','Retrofit','WorkManager','Firebase','Razorpay']},
  fuel: {name:'Petrol Pump Management System',description:'An Android operations application replacing manual fuel station records with digital inventory, reporting and employee management.',contributions:['Built digital fuel inventory, employee shift scheduling, sales and transaction reports and automated reconciliation.','Optimized database operations to reduce report generation and screen loading time.','Delivered owner, manager and staff access with secure offline data syncing.'],tech:['Kotlin','SQLite','Offline data sync']}
};
const dialog = document.getElementById('project-dialog');
let trigger = null;
document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => {
 const p = projects[button.dataset.project];
 if (!p) return;
 trigger = button;
 document.getElementById('dialog-title').textContent = p.name;
 document.getElementById('dialog-desc').textContent = p.description;
 const list = document.getElementById('dialog-list');
 list.replaceChildren(...p.contributions.map(text => { const node=document.createElement('li');node.textContent=text;return node; }));
 const chips = document.getElementById('dialog-chips');
 chips.replaceChildren(...p.tech.map(text => { const node=document.createElement('span');node.textContent=text;return node; }));
 dialog.showModal();
 document.body.style.overflow = 'hidden';
}));
dialog.querySelectorAll('.close-dialog,.close-bottom').forEach(b => b.addEventListener('click', () => dialog.close()));
dialog.addEventListener('click', e => { if(e.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => { document.body.style.overflow = ''; if (trigger) trigger.focus(); });

// Visualize different software development paths with accessible tab navigation.
const expertise = {
  android: {
    kicker: 'NATIVE MOBILE', title: 'Reliable Android experiences',
    desc: "Create responsive screens and maintainable application flows using Android's native tools, clean architecture and robust API integration.",
    tech: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Retrofit', 'Room'],
    flow: [['UI','Compose / XML'],['ViewModel','State & logic'],['Repository','API / Room']],
    file: 'LeadViewModel.kt', lang:'Kotlin', status:'UI → ViewModel → Repository',
    code: 'class LeadViewModel : ViewModel() {\n    fun loadLeads() {\n        viewModelScope.launch {\n            val leads = repository.getLeads()\n            uiState.value = leads\n        }\n    }\n}'
  },
  backend: {
    kicker: 'JAVA / SPRING', title: 'Reliable backend services',
    desc: 'Design REST API endpoints and service layers with Java and Spring, organizing server-side business logic, data access and client communication.',
    tech: ['Java', 'Spring', 'REST APIs', 'JSON', 'Repository Pattern'],
    flow: [['Controller','HTTP request'],['Service','Business logic'],['Repository','Data access']],
    file: 'LeadController.java', lang:'Java', status:'Controller → Service → Repository',
    code: '@RestController\n@RequestMapping("/leads")\nclass LeadController {\n    @GetMapping\n    List<Lead> getLeads() {\n        return leadService.findAll();\n    }\n}'
  },
  react: {
    kicker: 'CROSS-PLATFORM MOBILE', title: 'Reusable mobile interfaces',
    desc: 'Create cross-platform mobile screens with React Native, using reusable components, state-driven interfaces and API-connected workflows.',
    tech: ['React Native', 'JavaScript', 'Components', 'REST APIs'],
    flow: [['Screen','Reusable UI'],['State','Data & logic'],['API','REST service']],
    file: 'LeadList.jsx', lang:'JavaScript', status:'Screen → State → REST API',
    code: 'function LeadList({ leads }) {\n    return (\n        <FlatList\n            data={leads}\n            keyExtractor={item => item.id}\n            renderItem={({ item }) =>\n                <LeadCard lead={item} />\n            }\n        />\n    );\n}'
  }
};
const tabs = Array.from(document.querySelectorAll('[data-expertise]'));
const panel = document.getElementById('expertise-showcase');
const setExpertise = (key, focus=false) => {
  const data = expertise[key];
  tabs.forEach(tab => {
    const selected = tab.dataset.expertise === key;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    if(selected) {
      panel.setAttribute('aria-labelledby', tab.id);
      if(focus) tab.focus();
    }
  });
  document.getElementById('expertise-kicker').textContent = data.kicker;
  document.getElementById('expertise-title').textContent = data.title;
  document.getElementById('expertise-desc').textContent = data.desc;
  document.getElementById('expertise-tech').replaceChildren(...data.tech.map(text => {
    const span=document.createElement('span');span.textContent=text;return span;
  }));
  const flow = document.getElementById('expertise-flow');
  const items = [];
  for (const [index,[name,subtitle]] of data.flow.entries()) {
    if(index) items.push(document.createElement('i'));
    const div=document.createElement('div');
    const b=document.createElement('b');b.textContent=name;
    const small=document.createElement('small');small.textContent=subtitle;
    div.append(b,small);items.push(div);
  }
  flow.replaceChildren(...items);
  document.getElementById('code-file').textContent = data.file;
  document.getElementById('code-status').textContent = data.status;
  const code=document.createElement('code');
  const pieces=data.code.split(/(\b(?:class|fun|val|function|return|List|ViewModel)\b|@\w+|"(?:[^"\n]*)"|\b(?:getLeads|loadLeads|LeadList|FlatList|LeadCard|findAll)\b)/g);
  pieces.forEach((part,index)=>{
    if(index%2===0){code.append(document.createTextNode(part));return;}
    const span=document.createElement('span');
    span.className=part.startsWith('@')||part.startsWith('"')?'token-amber':/^(class|fun|val|function|return|List|ViewModel)$/.test(part)?'token-purple':'token-mint';
    span.textContent=part;code.append(span);
  });
  const pre=document.getElementById('code-example');pre.replaceChildren(code);pre.setAttribute('aria-label','Illustrative '+data.lang+' code example');
  panel.classList.remove('swap');void panel.offsetWidth;panel.classList.add('swap');
};
tabs.forEach((tab,index) => {
  tab.addEventListener('click',()=>setExpertise(tab.dataset.expertise));
  tab.addEventListener('keydown',event=>{
    let target;
    if(event.key==='ArrowRight') target=(index+1)%tabs.length;
    if(event.key==='ArrowLeft') target=(index-1+tabs.length)%tabs.length;
    if(event.key==='Home') target=0;
    if(event.key==='End') target=tabs.length-1;
    if(target!==undefined){event.preventDefault();setExpertise(tabs[target].dataset.expertise,true);}
  });
});
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduceMotion){
  let progressQueued=false;
  const updateProgress=()=>{
    const max=document.documentElement.scrollHeight-window.innerHeight;
    document.documentElement.style.setProperty('--scroll-progress',(max>0?Math.min(100,window.scrollY/max*100):0)+'%');
    progressQueued=false;
  };
  window.addEventListener('scroll',()=>{if(!progressQueued){progressQueued=true;requestAnimationFrame(updateProgress);}}, {passive:true});
  updateProgress();
  if('IntersectionObserver' in window){
    const countObserver=new IntersectionObserver((entries,obs)=>entries.forEach(entry=>{
      if(!entry.isIntersecting)return;
      const target=entry.target, value=Number(target.dataset.count), suffix=target.dataset.suffix||'';
      const start=performance.now();
      const frame=(now)=>{
        const progress=Math.min(1,(now-start)/850);
        target.textContent=Math.floor(value*(1-Math.pow(1-progress,3)))+suffix;
        if(progress<1)requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);obs.unobserve(target);
    }),{threshold:.45});
    document.querySelectorAll('[data-count]').forEach(el=>countObserver.observe(el));
  }
}
