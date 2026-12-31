document.documentElement.classList.add('js');
const themeToggle=document.querySelector('#theme-toggle');
function updateTheme(){const dark=document.documentElement.dataset.theme!=='light';themeToggle.querySelector('.theme-glyph').textContent=dark?'☀':'☾';themeToggle.querySelector('.theme-label').textContent=dark?'Light':'Dark';themeToggle.setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme');themeToggle.title=dark?'Switch to light theme':'Switch to dark theme';}
themeToggle.addEventListener('click',()=>{document.documentElement.dataset.theme=document.documentElement.dataset.theme==='light'?'dark':'light';try{localStorage.setItem('sj-theme',document.documentElement.dataset.theme)}catch(e){}updateTheme()});updateTheme();
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const intro=document.querySelector('#intro-film'),skip=document.querySelector('#intro-skip');
function dismissIntro(now=false){if(!intro||intro.hidden)return;document.body.classList.add('intro-complete');if(now)intro.classList.add('skip');intro.hidden=true;}
skip.addEventListener('click',()=>dismissIntro(true));intro.addEventListener('animationend',e=>{if(e.target===intro&&e.animationName==='codeEntryExit')dismissIntro()});addEventListener('keydown',e=>{if(e.key==='Escape')dismissIntro(true)});if(reduce)dismissIntro(true);setTimeout(()=>dismissIntro(),6950);

const nav=document.querySelector('.nav'),menu=document.querySelector('.menu'),links=document.querySelector('#links'),progress=document.querySelector('.scroll-progress');
menu.addEventListener('click',()=>{let open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
function onScroll(){nav.classList.toggle('scrolled',scrollY>Math.min(innerHeight*.68,580));progress.style.width=100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%';const journey=document.querySelector('.journey-main'),r=journey.getBoundingClientRect();journey.style.setProperty('--route-progress',Math.min(100,Math.max(0,(innerHeight*.56-r.top)/Math.max(1,r.height)*100))+'%');}addEventListener('scroll',onScroll,{passive:true});onScroll();
document.querySelectorAll('.timeline article').forEach((el,i)=>el.style.setProperty('--reveal-delay',((i%3)*.12)+'s'));const reveal=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');reveal.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>reveal.observe(el));
const sectionObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('arrived');links.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id))}}),{rootMargin:'-20% 0px -45% 0px'});document.querySelectorAll('.section').forEach(e=>sectionObserver.observe(e));
// An atmospheric, slow-moving light portal. All visual layers are original canvas graphics.
const hero=document.querySelector('.hero'),canvas=document.querySelector('#landscape'),introCanvas=document.querySelector('#intro-scene');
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
if(!reduce)requestAnimationFrame(loop);
// The road after the opening is a separate, scroll-reactive scene.
(()=>{
const canvas=document.querySelector('#landscape'),ctx=canvas.getContext('2d');let w=0,h=0,dpr=1,phase=0,last=0,px=0,py=0,sx=0,sy=0,visible=true;
const stars=Array.from({length:100},(_,i)=>[Math.sin(i*127.1)*.5+.5,Math.sin(i*311.7+1)*.5+.5,(i%4+1)*.3]);
const hero=document.querySelector('.hero');
const heroVis=new IntersectionObserver(e=>{visible=e[0].isIntersecting});heroVis.observe(hero);
function size(){const rect=canvas.getBoundingClientRect();w=rect.width;h=rect.height;dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);if(reduce)draw(0)}new ResizeObserver(size).observe(canvas);
hero.addEventListener('pointermove',e=>{px=(e.clientX/w-.5)*.6;py=(e.clientY/h-.5)*.6});hero.addEventListener('pointerleave',()=>{px=py=0});
function mountain(base,amp,color,seed,offset){ctx.beginPath();ctx.moveTo(0,h);for(let x=-30;x<=w+30;x+=9){const p=x/w;const y=base+Math.sin(p*9+seed)*amp*.44+Math.sin(p*21+seed*3)*amp*.18+Math.sin(p*46+seed)*amp*.08+Math.sin(p*3+seed)*amp*.25;ctx.lineTo(x,y+offset)}ctx.lineTo(w+40,h);ctx.closePath();ctx.fillStyle=color;ctx.fill()}
function draw(t){if(!w||!h||(!visible&&!reduce))return;const dt=Math.min(45,t-(last||t));last=t;if(!reduce){phase+=dt*.00046;sx+=(px-sx)*.023;sy+=(py-sy)*.023;}const scroll=Math.min(1,scrollY/Math.max(1,h)),travel=phase+scroll*3.8;const horizon=h*.44,vanish=w*(w<620?.78:.76)+sx*24,foreground=w*(w<620?.74:.77);ctx.clearRect(0,0,w,h);let sky=ctx.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#070a10');sky.addColorStop(.27,'#161f31');sky.addColorStop(.43,'#445b77');sky.addColorStop(.53,'#839ab7');sky.addColorStop(.60,'#b4c9df');sky.addColorStop(1,'#1a2638');ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
const sunX=vanish+Math.min(w*.095,95),sunY=horizon-h*.105,sunR=Math.min(w,h)*.087;const glow=ctx.createRadialGradient(sunX,sunY,0,sunX,sunY,sunR*3.5);glow.addColorStop(0,'#d0e7ff8f');glow.addColorStop(.35,'#a1c9f452');glow.addColorStop(1,'#9dcaf000');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);ctx.fillStyle='#e4f1ff';ctx.beginPath();ctx.arc(sunX,sunY,sunR,0,Math.PI*2);ctx.fill();
for(const [x,y,r] of stars){ctx.globalAlpha=.30+.35*Math.sin(x*80+phase);ctx.fillStyle='#edf7ff';ctx.beginPath();ctx.arc(x*w,y*h*.31,r,0,7);ctx.fill()}ctx.globalAlpha=1;
mountain(horizon+12,h*.11,'#647a98',.4,sy*6);mountain(horizon+27,h*.15,'#435b78',1.9,sy*10);mountain(horizon+48,h*.12,'#2b415d',4.4,sy*14);mountain(horizon+88,h*.15,'#202f45',8.7,sy*20);mountain(horizon+124,h*.16,'#151e2f',11,sy*26);
const ground=ctx.createLinearGradient(0,horizon,0,h);ground.addColorStop(0,'#2d3e55');ground.addColorStop(1,'#0b1018');ctx.fillStyle=ground;ctx.beginPath();ctx.moveTo(0,horizon+67);ctx.lineTo(vanish,horizon);ctx.lineTo(w,horizon+50);ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.closePath();ctx.fill();
// Perspective ribbon; animated lane markings approach the viewer.
function road(p){const bend=Math.sin(p*5.25+travel*.30)*p*(1-p)*w*.54;const center=vanish+(foreground-vanish)*p+bend+sx*18*p;const spread=4+Math.pow(p,1.72)*w*(w<620?.36:.27);return {x:center,y:horizon+(h-horizon)*Math.pow(p,1.18),s:spread}}
function ribbon(mult,fill){ctx.beginPath();for(let i=0;i<=150;i++){const a=road(i/150);ctx.lineTo(a.x-a.s*mult,a.y)}for(let i=150;i>=0;i--){const a=road(i/150);ctx.lineTo(a.x+a.s*mult,a.y)}ctx.closePath();ctx.fillStyle=fill;ctx.fill()}
ribbon(1.16,'#536079');ribbon(1.10,'#8ca4c0');const asphalt=ctx.createLinearGradient(0,horizon,0,h);asphalt.addColorStop(0,'#374459');asphalt.addColorStop(1,'#111720');ribbon(1,asphalt);
ctx.save();ctx.globalAlpha=.12;let reflect=ctx.createLinearGradient(0,horizon,0,horizon+(h-horizon)*.62);reflect.addColorStop(0,'#bcd9fb');reflect.addColorStop(1,'#bcd9fb00');ribbon(.93,reflect);ctx.restore();
for(let side of [-1,1]){ctx.beginPath();for(let i=0;i<=120;i++){let a=road(i/120);ctx.lineTo(a.x+side*a.s*.87,a.y)}ctx.lineWidth=2.2;ctx.strokeStyle='#d1e4f6bb';ctx.stroke()}
function dash(p0,p1,side=0){if(p1<=0||p0>=1)return;const a=road(Math.max(0,p0)),b=road(Math.min(1,p1));ctx.beginPath();ctx.moveTo(a.x+side*a.s*.95-a.s*.013,a.y);ctx.lineTo(a.x+side*a.s*.95+a.s*.013,a.y);ctx.lineTo(b.x+side*b.s*.95+b.s*.013,b.y);ctx.lineTo(b.x+side*b.s*.95-b.s*.013,b.y);ctx.closePath();ctx.fillStyle='#dcecff';ctx.fill()}
for(let i=0;i<21;i++){let z=((i/21+travel*.17)%1);let p=Math.pow(z,2.4),p1=Math.pow(Math.min(1,z+.025),2.4);dash(p,p1);}
for(let i=0;i<12;i++){let q=((i/12+travel*.17)%1),p=Math.pow(q,2.4),a=road(p);for(let side of [-1,1]){let x=a.x+side*a.s*1.28,ht=4+p*35;ctx.fillStyle='#738aa4';ctx.fillRect(x-1-p*2,a.y-ht,2+p*4,ht);ctx.fillStyle='#e0efff';ctx.fillRect(x-1-p*2,a.y-ht,2+p*4,2+p*4);}}
}
function loop(t){if(visible)draw(t);requestAnimationFrame(loop)}size();if(!reduce)requestAnimationFrame(loop);
})();
// Curated GitHub projects: two default projects, opt in via portfolio and opt out via portfolio-hide.
const user='sahanijohari21',list=document.querySelector('#project-list'),sync=document.querySelector('#sync-status');
function normalize(v){return (v||'').toLowerCase().replace(/[^a-z0-9]/g,'')}
function repoTitle(v){return v.replace(/[-_]+/g,' ').replace(/\b\w/g,ch=>ch.toUpperCase())}
function addRepo(repo){const row=document.createElement('article');row.className='project-row reveal visible';const icon=document.createElement('div');icon.className='project-icon repo-icon';icon.textContent='‹/›';const content=document.createElement('div');content.className='project-text';const meta=document.createElement('p');meta.className='project-meta';meta.textContent=repo.language||'GitHub project';const title=document.createElement('h3');title.textContent=repoTitle(repo.name);const description=document.createElement('p');description.textContent=repo.description||'Explore the project and its source code on GitHub.';content.append(meta,title,description);const link=document.createElement('a');link.className='project-link';link.textContent='View on GitHub';link.href=repo.html_url;link.target='_blank';link.rel='noopener';row.append(icon,content,link);list.append(row)}
function classifyRepo(repo){const n=normalize(repo.name);return n.includes('studentrecord')?0:n.includes('weather')&&n.includes('app')?1:-1;}
function hasTopic(repo,topic){return Array.isArray(repo.topics)&&repo.topics.includes(topic)}
function projectSelection(repos){return repos.filter(r=>!r.fork&&!r.archived&&!r.private&&normalize(r.name)!==normalize(user)&&!hasTopic(r,'portfolio-hide')&&(classifyRepo(r)>=0||hasTopic(r,'portfolio')));}
async function refreshProjects(){try{
 const all=[];for(let page=1;page<=10;page++){const response=await fetch('https://api.github.com/users/'+user+'/repos?sort=updated&direction=desc&per_page=100&page='+page,{headers:{Accept:'application/vnd.github+json'},signal:AbortSignal.timeout(7000)});if(!response.ok)throw Error('GitHub unavailable');const repos=await response.json();if(!Array.isArray(repos))throw Error('Unexpected GitHub response');all.push(...repos);if(repos.length<100)break}
 const rows=Array.from(list.children),selected=projectSelection(all),used=new Set();
 for(let i=0;i<2;i++){let matches=all.filter(r=>classifyRepo(r)===i&&!r.fork&&!r.archived&&!r.private);let match=selected.find(r=>classifyRepo(r)===i);if(match){rows[i].querySelector('a').href=match.html_url;if(match.description)rows[i].querySelector('.project-text p:not(.project-meta)').textContent=match.description;used.add(match.id)}else if(matches.some(r=>hasTopic(r,'portfolio-hide'))){rows[i].remove()}}
 selected.filter(r=>!used.has(r.id)&&hasTopic(r,'portfolio')).forEach(addRepo);
 if(!list.children.length){const msg=document.createElement('p');msg.textContent='New projects coming soon.';msg.className='project-empty';list.append(msg)}
 sync.textContent='Selected projects from GitHub.';
 }catch(e){sync.textContent='Showing saved featured projects.';}}
refreshProjects();
