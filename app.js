document.documentElement.classList.add('js');
const themeToggle=document.querySelector('#theme-toggle');
function updateTheme(){const dark=document.documentElement.dataset.theme!=='light';themeToggle.querySelector('.theme-glyph').textContent=dark?'☀':'☾';themeToggle.querySelector('.theme-label').textContent=dark?'Light':'Dark';themeToggle.setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme');themeToggle.title=dark?'Switch to light theme':'Switch to dark theme';}
themeToggle.addEventListener('click',()=>{document.documentElement.dataset.theme=document.documentElement.dataset.theme==='light'?'dark':'light';try{localStorage.setItem('sj-after-dark-theme',document.documentElement.dataset.theme)}catch(e){}updateTheme()});updateTheme();
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const intro=document.querySelector('#intro-film'),skip=document.querySelector('#intro-skip');
function dismissIntro(now=false){if(!intro||intro.hidden)return;document.body.classList.add('intro-complete');if(now)intro.classList.add('skip');intro.hidden=true;try{localStorage.setItem('sj-after-dark-intro-seen','1')}catch(e){}}
skip.addEventListener('click',()=>dismissIntro(true));intro.addEventListener('animationend',e=>{if(e.target===intro&&e.animationName==='codeEntryExit')dismissIntro()});addEventListener('keydown',e=>{if(e.key==='Escape')dismissIntro(true)});if(reduce||document.documentElement.classList.contains('intro-seen'))dismissIntro(true);setTimeout(()=>dismissIntro(),6950);document.querySelector('#replay-intro').addEventListener('click',()=>{try{localStorage.removeItem('sj-after-dark-intro-seen')}catch(e){}location.hash='home';location.reload()});

const nav=document.querySelector('.nav'),menu=document.querySelector('.menu'),links=document.querySelector('#links'),progress=document.querySelector('.scroll-progress');
menu.addEventListener('click',()=>{let open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
function onScroll(){nav.classList.toggle('scrolled',scrollY>Math.min(innerHeight*.68,580));progress.style.width=100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%';}addEventListener('scroll',onScroll,{passive:true});onScroll();
document.querySelectorAll('.timeline article').forEach((el,i)=>el.style.setProperty('--reveal-delay',((i%3)*.12)+'s'));const reveal=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');reveal.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>reveal.observe(el));
const sectionObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('arrived');links.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id))}}),{rootMargin:'-20% 0px -45% 0px'});document.querySelectorAll('.section').forEach(e=>sectionObserver.observe(e));
// An atmospheric, slow-moving light portal. All visual layers are original canvas graphics.
const hero=document.querySelector('.hero'),introCanvas=document.querySelector('#intro-scene');
const tau=Math.PI*2;let mouseX=0,mouseY=0,offsetX=0,offsetY=0,visible=true;
const stars=Array.from({length:170},(_,i)=>({x:(Math.sin(i*123.1+3)*.5+.5),y:(Math.sin(i*331.9+2)*.5+.5),r:.25+(i%5)*.17,alpha:.12+(i%7)*.07}));
const sparks=Array.from({length:310},(_,i)=>({a:i*2.3999632297,d:(Math.sin(i*193.7)*.5+.5),z:(Math.sin(i*17.51+9)*.5+.5),r:.55+(i%3)*.34}));
const contexts=[introCanvas].map(el=>({el,ctx:el.getContext('2d'),w:0,h:0,dpr:1}));
function size(c){const r=c.el.getBoundingClientRect();if(!r.width||!r.height)return;c.dpr=Math.min(devicePixelRatio||1,1.65);c.w=r.width;c.h=r.height;c.el.width=Math.round(c.w*c.dpr);c.el.height=Math.round(c.h*c.dpr);c.ctx.setTransform(c.dpr,0,0,c.dpr,0,0);}
contexts.forEach(c=>{new ResizeObserver(()=>{size(c);if(reduce)render(c,0,c.el===introCanvas)}).observe(c.el);size(c)});
hero.addEventListener('pointermove',e=>{mouseX=(e.clientX-innerWidth/2)/innerWidth;mouseY=(e.clientY-innerHeight/2)/innerHeight});hero.addEventListener('pointerleave',()=>{mouseX=mouseY=0});
new IntersectionObserver(e=>{visible=e[0].isIntersecting}).observe(hero);
function render(c,time,opening=false){const {ctx,w,h}=c;if(!w||!h)return;const mobile=w<620,sc=Math.min(scrollY/Math.max(h,1),1),introT=Math.min(1,time/6.6),phase=time*.15+sc*.3;const cx=opening?w*.5:w*(mobile?.63:.75)+offsetX*26,cy=opening?h*.52:h*(mobile?.69:.50)+offsetY*20;const R=Math.min(w,h)*(opening?.31:mobile?.44:.39)*(opening?.73+.44*introT:1+.15*sc);
ctx.clearRect(0,0,w,h);ctx.fillStyle='#08090c';ctx.fillRect(0,0,w,h);
const neb=ctx.createRadialGradient(cx,cy,0,cx,cy,R*2.5);neb.addColorStop(0,'#171e29');neb.addColorStop(.32,'#182735');neb.addColorStop(.55,'#111923');neb.addColorStop(1,'#08090c');ctx.fillStyle=neb;ctx.fillRect(0,0,w,h);
for(const p of stars){const alpha=p.alpha*(.75+.25*Math.sin(phase*2+p.x*15));ctx.fillStyle='rgba(206,222,245,'+alpha+')';ctx.beginPath();ctx.arc(p.x*w,p.y*h,p.r,0,tau);ctx.fill()}
ctx.save();ctx.translate(cx,cy);ctx.rotate(-.29);
// Wide soft ring halo, with a luminous edge and dark central void.
const outer=ctx.createRadialGradient(0,0,R*.62,0,0,R*1.48);outer.addColorStop(0,'#07090c00');outer.addColorStop(.25,'#7f9cbe08');outer.addColorStop(.48,'#abc9ef48');outer.addColorStop(.58,'#a9c7ec23');outer.addColorStop(1,'#090c1000');ctx.save();ctx.scale(1,.80);ctx.fillStyle=outer;ctx.fillRect(-R*1.6,-R*1.6,R*3.2,R*3.2);ctx.restore();
const voidG=ctx.createRadialGradient(0,0,0,0,0,R*.76);voidG.addColorStop(0,'#020305');voidG.addColorStop(.75,'#05090f');voidG.addColorStop(1,'#070a0f00');ctx.save();ctx.scale(1,.80);ctx.fillStyle=voidG;ctx.beginPath();ctx.arc(0,0,R*.76,0,tau);ctx.fill();ctx.restore();
for(let j=0;j<24;j++){const r=R*(.74+j*.019),a=phase*.27+j*.19;ctx.strokeStyle='rgba(150,188,235,'+(.028+(j%5)*.013)+')';ctx.lineWidth=.55+(j%4)*.4;ctx.beginPath();ctx.ellipse(0,0,r,r*.8,0,a,a+tau*(.50+(j%6)*.067));ctx.stroke()}
for(let j=0;j<7;j++){const a=phase*.42+j*.86,r=R*(.88+j*.026);const g=ctx.createLinearGradient(-r,-r,r,r);g.addColorStop(0,'#21334700');g.addColorStop(.28,'#a5c7f288');g.addColorStop(.55,'#e8f4fff0');g.addColorStop(.8,'#7398c859');g.addColorStop(1,'#293d5700');ctx.strokeStyle=g;ctx.lineWidth=j%3===0?1.9:.8;ctx.beginPath();ctx.ellipse(0,0,r,r*.8,0,a,a+1.5+(j%3)*.66);ctx.stroke()}
for(const p of sparks){const angle=p.a+phase*(.12+p.z*.12),r=R*(.80+p.d*.67),x=Math.cos(angle)*r,y=Math.sin(angle)*r*.8;const br=.14+p.z*.61;ctx.fillStyle='rgba(185,217,255,'+br+')';ctx.beginPath();ctx.arc(x,y,p.r*(.7+p.z*.5),0,tau);ctx.fill();if(p.z>.96){ctx.strokeStyle='rgba(206,225,255,.18)';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(angle)*R*.047,y+Math.sin(angle)*R*.047);ctx.stroke()}}
ctx.restore();
// Controlled diagonal light sweep creates a cinematic lens effect rather than a road.
const sweep=ctx.createLinearGradient(cx-R*1.5,cy+R*.6,cx+R*1.5,cy-R*.6);sweep.addColorStop(0,'#94b6db00');sweep.addColorStop(.46,'#94b6db0c');sweep.addColorStop(.50,'#e0f0ff24');sweep.addColorStop(.54,'#94b6db0a');sweep.addColorStop(1,'#94b6db00');ctx.fillStyle=sweep;ctx.fillRect(cx-R*1.6,cy-R*1.1,R*3.2,R*2.2);
}
let start=performance.now(),lastFrame=0;
function loop(now){const t=(now-start)/1000;if(now-lastFrame>32){lastFrame=now;offsetX+=(mouseX-offsetX)*.035;offsetY+=(mouseY-offsetY)*.035;if(!intro.hidden)render(contexts[0],t,true)}if(!intro.hidden)requestAnimationFrame(loop)}
if(!reduce&&!intro.hidden)requestAnimationFrame(loop);
// Skills: edit skills.json. Existing static badges remain as an offline fallback.
const skillList=document.querySelector('#skill-list');
const skillTones=new Set(['js','html','c','py','gh','green','blue','orange','purple','slate','cyan','yellow']);
function makeSkill(skill){
  const item=document.createElement('div');const icon=document.createElement('span');
  icon.className='skill-logo '+(skillTones.has(skill.tone)?skill.tone:'slate');icon.setAttribute('aria-hidden','true');
  icon.textContent=typeof skill.icon==='string'&&skill.icon.trim()?skill.icon:skill.name.slice(0,2);
  if(typeof skill.logo==='string'&&/^icons\/[a-zA-Z0-9_./-]+\.(png|webp|jpe?g|svg)$/i.test(skill.logo)&&!skill.logo.includes('..')){
    const image=new Image();image.alt='';image.loading='eager';image.addEventListener('load',()=>{icon.replaceChildren(image)});image.src=skill.logo;
  }
  const label=document.createElement('strong');label.textContent=skill.name;
  const caption=document.createElement('small');caption.textContent=typeof skill.description==='string'?skill.description:'';
  item.append(icon,label);if(caption.textContent)item.append(caption);return item;
}
async function refreshSkills(){
 try{const response=await fetch('./skills.json',{cache:'no-cache'});if(!response.ok)throw Error('Skills unavailable');const entries=await response.json();if(!Array.isArray(entries))throw Error('Invalid skills');const valid=entries.filter(s=>s&&typeof s.name==='string'&&s.name.trim());if(!valid.length)throw Error('No skills');const groups=new Map();for(const skill of valid){const name=typeof skill.category==='string'&&skill.category.trim()?skill.category.trim():'Other';if(!groups.has(name))groups.set(name,[]);groups.get(name).push(skill)}const ordered=[...new Set(['Languages','Web','Tools',...groups.keys()])].filter(key=>groups.has(key));skillList.replaceChildren(...ordered.map(key=>{const group=document.createElement('div');group.className='skill-group';const title=document.createElement('h3');title.textContent=key;const strip=document.createElement('div');strip.className='skill-strip';strip.append(...groups.get(key).map(makeSkill));group.append(title,strip);return group}));}
 catch(e){/* Keep the original five badges if the JSON is not available. */}
}
refreshSkills();

// Curated GitHub projects. Defaults are exact repositories; topics select extra projects.
const user='sahanijohari21',list=document.querySelector('#project-list'),sync=document.querySelector('#sync-status');
const featured=['Student-Record-Manager','Weather-App'];
function repoTitle(v){return v.replace(/[-_]+/g,' ').replace(/\b\w/g,ch=>ch.toUpperCase())}
function safeHttp(v){try{const u=new URL(v);return ['https:','http:'].includes(u.protocol)?u.href:null}catch{return null}}
function normalizeRepoName(v){return String(v||'').toLowerCase()}
function hasTopic(repo,topic){return Array.isArray(repo.topics)&&repo.topics.includes(topic)}
function projectSelection(repos){return repos.filter(r=>r&&typeof r.name==='string'&&!r.fork&&!r.archived&&!r.private&&normalizeRepoName(r.name)!==user&&normalizeRepoName(r.name)!==user+'.github.io'&&!hasTopic(r,'portfolio-hide')&&(featured.some(n=>normalizeRepoName(n)===normalizeRepoName(r.name))||hasTopic(r,'portfolio')))}
function projectLink(url,text,kind){const a=document.createElement('a');a.className='project-link '+kind;a.textContent=text;a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a}
function attachPreview(row,repo){
  if(row.dataset.thumb)return; // Stable custom thumbnails for the two featured projects.
  const thumb=row.querySelector('.project-icon');if(!thumb||thumb.dataset.previewSet==='true')return;
  const branch=typeof repo.default_branch==='string'&&repo.default_branch?repo.default_branch:'HEAD';
  const src='https://raw.githubusercontent.com/'+user+'/'+encodeURIComponent(repo.name)+'/'+branch.split('/').map(encodeURIComponent).join('/')+'/preview.png';
  const image=new Image();image.alt=repoTitle(repo.name)+' screenshot';image.loading='eager';image.decoding='async';
  image.addEventListener('load',()=>{const a=document.createElement('a');a.className='project-preview';a.href=src;a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label','Open '+repoTitle(repo.name)+' screenshot');a.append(image);thumb.replaceChildren(a);thumb.dataset.previewSet='true';row.classList.add('has-preview')});
  image.addEventListener('error',()=>{/* Keep the existing illustrative project icon. */});
  image.src=src;
}
function updateRepo(row,repo){
 const source=safeHttp(repo.html_url)||'https://github.com/'+user+'/'+encodeURIComponent(repo.name);
 let actions=row.querySelector('.project-actions');
 if(!actions){actions=document.createElement('div');actions.className='project-actions';row.append(actions)}
 actions.replaceChildren(projectLink(source,'Source code','source-link'));
 const demo=safeHttp(row.dataset.demo)||safeHttp(repo.homepage);
 if(demo&&new URL(demo).hostname!=='github.com'&&demo!==source)actions.prepend(projectLink(demo,'Live demo','demo-link'));
 attachPreview(row,repo);
}
function addRepo(repo){
 const row=document.createElement('article');row.className='project-row reveal visible';row.dataset.repo=repo.name;
 const icon=document.createElement('div');icon.className='project-icon repo-icon';icon.textContent='‹/›';
 const content=document.createElement('div');content.className='project-text';const meta=document.createElement('p');meta.className='project-meta';meta.textContent=repo.language||'GitHub project';
 const title=document.createElement('h3');title.textContent=repoTitle(repo.name);const description=document.createElement('p');description.textContent=repo.description||'Explore the project and its source code on GitHub.';
 const actions=document.createElement('div');actions.className='project-actions';content.append(meta,title,description);row.append(icon,content,actions);list.append(row);updateRepo(row,repo)
}
async function refreshProjects(){
 const rows=Array.from(list.querySelectorAll('[data-repo]'));
 try{
   const all=[];for(let page=1;page<=10;page++){const response=await fetch('https://api.github.com/users/'+user+'/repos?sort=updated&direction=desc&per_page=100&page='+page,{headers:{Accept:'application/vnd.github+json'},signal:AbortSignal.timeout(7000)});if(!response.ok)throw Error('GitHub unavailable');const repos=await response.json();if(!Array.isArray(repos))throw Error('Unexpected GitHub response');all.push(...repos);if(repos.length<100)break}
   const selected=projectSelection(all),used=new Set();
   for(const row of rows){const name=normalizeRepoName(row.dataset.repo), match=selected.find(r=>normalizeRepoName(r.name)===name);if(match){updateRepo(row,match);used.add(name)}else{const exists=all.some(r=>normalizeRepoName(r.name)===name);if(exists)row.remove();else attachPreview(row,{name:row.dataset.repo})}}
   selected.filter(r=>!used.has(normalizeRepoName(r.name))&&hasTopic(r,'portfolio')).forEach(addRepo);
   if(!list.children.length){const msg=document.createElement('p');msg.textContent='New projects coming soon.';msg.className='project-empty';list.append(msg)}
   sync.textContent='Selected GitHub projects loaded.';
 }catch(e){for(const row of rows)attachPreview(row,{name:row.dataset.repo});sync.textContent='Showing saved featured projects and source links.'}
}
refreshProjects();

// Code core: a layered, projected 3D processor, with cursor-controlled orientation.
(()=>{
 const scene=document.querySelector('#signal'),host=scene.parentElement,ctx=scene.getContext('2d');if(!ctx)return;
 let w=0,h=0,dpr=1,targetX=0,targetY=0,rx=-.30,ry=-.45,visible=true,frame=0,clock=0;
 const tau=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const seed=n=>{const f=Math.sin(n*127.1+311.7)*43758.5453;return f-Math.floor(f)};
 const particles=Array.from({length:145},(_,i)=>{const a=seed(i*3)*tau,b=seed(i*3+1)*2-1,r=2.0+seed(i*3+2)*.82,q=Math.sqrt(1-b*b);return [r*q*Math.cos(a),r*b,r*q*Math.sin(a),seed(i+777)]});
 const traces=[];
 for(let side=0;side<4;side++)for(let i=0;i<9;i++){
  const p=(i-4)*.25;const a=1.25,b=1.68+(i%3)*.17,c=2.0+(i%2)*.20;
  const pts=[[p,a,.08],[p,b,.08],[p+(i%2?-.12:.12),b+.12,.08],[p+(i%2?-.12:.12),c,.08]];
  const theta=side*Math.PI/2;
  traces.push({pts:pts.map(([x,y,z])=>[x*Math.cos(theta)-y*Math.sin(theta),x*Math.sin(theta)+y*Math.cos(theta),z]),phase:seed(side*14+i)});
 }
 const paths=[[[ -.20,-.61,.68],[-.87,0,.68],[-.20,.61,.68]],[[.20,-.61,.68],[.87,0,.68],[.20,.61,.68]],[[.15,-.77,.68],[-.15,.77,.68]]];
 function resize(){const r=host.getBoundingClientRect();w=r.width;h=r.height;if(!w||!h)return;dpr=Math.min(devicePixelRatio||1,2);scene.width=Math.round(w*dpr);scene.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);draw(clock);}
 function pointer(e){const r=hero.getBoundingClientRect();targetX=clamp((e.clientX-r.left-r.width/2)/Math.max(r.width*.5,1),-1,1);targetY=clamp((e.clientY-r.top-r.height/2)/Math.max(r.height*.5,1),-1,1);}
 hero.addEventListener('pointermove',pointer,{passive:true});hero.addEventListener('pointerleave',()=>{targetX=targetY=0});
 new ResizeObserver(resize).observe(host);new IntersectionObserver(e=>{visible=e[0].isIntersecting}).observe(host);
 function draw(ms){
  if(!w||!h)return;
  const t=reduce?0:ms*.001;
  const aimX=reduce?-.30:-.30+targetY*.68,aimY=reduce?-.45:-.45+targetX*.96;
  rx+=(aimX-rx)*.10;ry+=(aimY-ry)*.10;
  const rz=-.12+Math.sin(t*.35)*.028,ca=Math.cos(rx),sa=Math.sin(rx),cb=Math.cos(ry),sb=Math.sin(ry),cc=Math.cos(rz),sc=Math.sin(rz);
  const size=Math.min(w,h)*.178,cx=w*.53,cy=h*.48+Math.sin(t*.85)*7;
  function project(v){let [x,y,z]=v;let X=x*cb+z*sb,Z=-x*sb+z*cb,Y=y*ca-Z*sa;Z=y*sa+Z*ca;let k=7/(7-Z);return {x:cx+(X*cc-Y*sc)*size*k,y:cy+(X*sc+Y*cc)*size*k,z:Z,k};}
  function path(v,close=false){ctx.beginPath();v.forEach((p,i)=>{const q=project(p);if(i)ctx.lineTo(q.x,q.y);else ctx.moveTo(q.x,q.y)});if(close)ctx.closePath()}
  function line(v,color,width=1,glow=0){path(v);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.shadowColor=color;ctx.shadowBlur=glow;ctx.lineJoin='round';ctx.lineCap='round';ctx.stroke();ctx.shadowBlur=0;}
  function polygon(v,fill,stroke,width=1){path(v,true);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}}
  function square(r,z){return [[-r,-r,z],[r,-r,z],[r,r,z],[-r,r,z]]}
  function chip(r,z1,z2,fill,edge){
   const back=square(r,z1),front=square(r,z2);
   const faces=Array.from({length:4},(_,i)=>[back[i],back[(i+1)%4],front[(i+1)%4],front[i]]);
   faces.push(back,front);faces.sort((a,b)=>a.reduce((s,p)=>s+project(p).z,0)-b.reduce((s,p)=>s+project(p).z,0));
   faces.forEach((v,i)=>polygon(v, i===faces.length-1?fill:'rgba(9,24,18,.89)',edge,i===faces.length-1?1.5:.9));
  }
  ctx.clearRect(0,0,w,h);
  const glow=ctx.createRadialGradient(cx,cy,0,cx,cy,size*3.25);glow.addColorStop(0,'rgba(143,248,191,.13)');glow.addColorStop(.48,'rgba(72,149,105,.06)');glow.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
  // An orbital coordinate frame follows the chip, not a separate scrolling road.
  for(let j=0;j<2;j++){const orbit=Array.from({length:100},(_,i)=>{const a=i/99*tau;return [2.62*Math.cos(a),2.62*Math.sin(a),j?-.28:-.60]});line(orbit,j?'rgba(184,249,207,.16)':'rgba(184,249,207,.08)',.7)}
  const drawParticles=(front)=>{for(const p of particles){const a=t*.13,xyz=[p[0]*Math.cos(a)-p[2]*Math.sin(a),p[1],p[0]*Math.sin(a)+p[2]*Math.cos(a)],q=project(xyz);if((q.z>0)!==front)continue;ctx.fillStyle='rgba(188,240,205,'+(.13+.30*p[3])+')';ctx.beginPath();ctx.arc(q.x,q.y,.5+p[3]*.9,0,tau);ctx.fill()}};
  drawParticles(false);
  // Animated PCB signal traces and small terminals.
  for(const tr of traces){line(tr.pts,'rgba(126,187,154,.25)',.85);const end=project(tr.pts.at(-1));ctx.fillStyle='rgba(193,255,216,.65)';ctx.beginPath();ctx.arc(end.x,end.y,1.7,0,tau);ctx.fill();const k=(t*.30+tr.phase)%1,ind=Math.min(2,Math.floor(k*3)),f=k*3-ind,a=tr.pts[ind],b=tr.pts[ind+1];const q=project(a.map((v,i)=>v+(b[i]-v)*f));ctx.fillStyle='#caffdf';ctx.shadowColor='#9bf0b8';ctx.shadowBlur=12;ctx.beginPath();ctx.arc(q.x,q.y,1.7,0,tau);ctx.fill();ctx.shadowBlur=0;}
  // Stacked chips, like floating glass and brushed metal circuit layers.
  chip(1.44,-.46,-.30,'rgba(12,29,22,.78)','rgba(130,200,158,.35)');
  chip(1.34,-.20,-.02,'rgba(14,33,25,.94)','rgba(163,221,185,.52)');
  for(let side=0;side<4;side++)for(let j=0;j<9;j++){const a=(j-4)*.25,k=side*Math.PI/2;const v=(x,y,z)=>[x*Math.cos(k)-y*Math.sin(k),x*Math.sin(k)+y*Math.cos(k),z];line([v(a,1.12,.17),v(a,1.47,.17)],'rgba(202,239,214,.58)',2.1)}
  chip(1.22,.07,.53,'rgba(19,40,29,.97)','rgba(191,247,207,.80)');
  polygon(square(1.08,.545),'rgba(10,23,16,.90)','rgba(170,237,191,.30)',1);
  // fine technical grid and four corners inside the face
  for(let n=-4;n<=4;n++){const a=n*.23;line([[a,-1.03,.56],[a,1.03,.56]],'rgba(183,245,204,.055)',.65);line([[-1.03,a,.56],[1.03,a,.56]],'rgba(183,245,204,.055)',.65)}
  for(const x of [-1,1])for(const y of [-1,1])line([[x*.98,y*.82,.58],[x*.98,y*.98,.58],[x*.82,y*.98,.58]],'rgba(199,255,216,.76)',1.6)
  // Intentionally recognizable developer symbol, extruded forward from the processor.
  for(let d=0;d<6;d++)for(const p of paths)line(p.map(v=>[v[0],v[1],.58+d*.021]),'rgba(61,134,93,.30)',size*.074);
  for(const p of paths){line(p,'rgba(149,255,190,.28)',size*.12,18);line(p,'#b7fad0',size*.066,8);line(p,'#e2ffec',size*.031)}
  drawParticles(true);
 }
 resize();
 function tick(t){clock=t;if(visible&&t-frame>30){frame=t;draw(t)}requestAnimationFrame(tick)}
 if(!reduce)requestAnimationFrame(tick);
})();
