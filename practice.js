import {bank,getDrill,domains,inDomain} from './drills.js';
import {principles,dispositions} from './curation.js';
const root=document.querySelector('#taste-practice'), storage=document.querySelector('#taste-storage');
const key='taste-progress-v2', oldKey='taste-progress-v1';
const known=id=>bank.some(q=>q.id===id), topics=new Map(domains);
const fresh=()=>({turn:0,domain:'all',cursors:{all:0},retry:[],review:null});
const count=n=>Number.isSafeInteger(n)&&n>=0;
let state=fresh(), canSave=true;
try {
 const raw=localStorage.getItem(key), old=raw?null:localStorage.getItem(oldKey);
 if(raw){ const s=JSON.parse(raw); if(count(s.turn)&&topics.has(s.domain)&&s.cursors&&typeof s.cursors==='object'&&Object.entries(s.cursors).every(([k,v])=>topics.has(k)&&count(v))&&Array.isArray(s.retry)) state={...s,retry:s.retry.filter(r=>r&&known(r.id)&&Number.isSafeInteger(r.at)),review:known(s.review)?s.review:null}; }
 else if(old){ const s=JSON.parse(old); if(count(s.turn)&&count(s.cursor)&&Array.isArray(s.retry)) { const retry=s.retry.filter(r=>r&&known(r.id)&&Number.isSafeInteger(r.at)), pending=known(s.review); if(pending)retry.push({at:s.turn,id:s.review}); state={...fresh(),turn:s.turn,cursors:{all:s.cursor+(pending?1:0)},retry}; } }
} catch {canSave=false;}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(state));canSave=true;}catch{canSave=false;}};
const el=(tag,cls,text)=>{ const n=document.createElement(tag); if(cls)n.className=cls; if(text!==undefined)n.textContent=text;return n;};
const svg=(tag,attrs,text)=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag); for(const [k,v] of Object.entries(attrs)) n.setAttribute(k,v); if(text!==undefined)n.textContent=text; return n;};
const TONES={ink:'var(--ds-ink)',ink2:'var(--ds-ink-2)',ink4:'var(--ds-ink-4)',page:'var(--ds-page)',raised:'var(--ds-raised)',hairline:'var(--ds-hairline)',accent:'#23493e',good:'#2d6a4f',bad:'#b3261e',warn:'#8a4f00',goodBg:'#dcebe2',badBg:'#f6dcd8',warnBg:'#f5e3c2'};
const tone=c=>TONES[c]??c, MONO='ui-monospace,SFMono-Regular,Consolas,monospace';
function shape(s){
 let n;
 if(s.t==='rect') n=svg('rect',{x:s.x,y:s.y,width:s.w,height:s.h,rx:s.r??0});
 else if(s.t==='text'){ n=svg('text',{x:s.x,y:s.y,'text-anchor':s.anchor??'start'},s.s); n.style.font=`${s.weight??500} ${s.size??15}px ${s.mono?MONO:'system-ui,sans-serif'}`; }
 else if(s.t==='line') n=svg('line',{x1:s.x1,y1:s.y1,x2:s.x2,y2:s.y2});
 else if(s.t==='circle') n=svg('circle',{cx:s.cx,cy:s.cy,r:s.r});
 else if(s.t==='path') n=svg('path',{d:s.d});
 else return null;
 const fill=s.fill??(s.t==='text'?'ink':s.t==='rect'||s.t==='circle'?'page':'none'), stroke=s.stroke??(s.t==='line'?'ink4':undefined);
 n.style.fill=tone(fill); if(stroke){n.style.stroke=tone(stroke);n.style.strokeWidth=s.sw??1.5;} if(s.dash)n.style.strokeDasharray=s.dash;
 return n;
}
function picker(){
 // Topic chips. A scroll row on phones, a wrapping row on wider screens.
 const wrap=el('div','taste-topic'); wrap.setAttribute('role','group'); wrap.setAttribute('aria-label','Topic');
 for(const [k,v] of domains){
  const b=el('button','taste-chip'); b.type='button'; b.dataset.domain=k; b.setAttribute('aria-pressed',String(k===state.domain));
  b.append(el('span','taste-dot'),el('span',null,v));
  b.addEventListener('click',()=>{
   if(k===state.domain) return;
   // A pending revisit goes back in the queue, and the fresh question it was holding back counts as seen.
   const cursors={...state.cursors}, retry=[...state.retry];
   if(state.review){cursors[state.domain]=(cursors[state.domain]??0)+1;retry.push({at:state.turn,id:state.review});}
   cursors[k]??=0; state={...state,domain:k,cursors,retry,review:null};save();render(true);
  });
  wrap.append(b);
 }
 return wrap;
}
function render(focus=false){
 const d=bank.find(q=>q.id===state.review)??getDrill(state.cursors[state.domain]??0,state.domain);
 const visual=el('section','taste-visual'), visualLabel=`Question ${state.turn+1}${state.review?' · Revisit':''}`;
 visual.tabIndex=-1; visual.setAttribute('aria-label',`${visualLabel}: ${d.skill}. Scenarios.`);
 const kicker=el('div','taste-kicker'), topic=el('span','taste-tag'); topic.dataset.domain=d.domain; topic.append(el('span','taste-dot'),document.createTextNode(topics.get(d.domain)));
 const level=el('span','taste-level'); level.setAttribute('aria-label',`Level ${d.level} of 3`); for(let i=1;i<=3;i++)level.append(el('i',i<=d.level?'on':null)); level.append(el('span',null,`Level ${d.level}`));
 kicker.append(el('span','taste-count',visualLabel),topic,el('span','taste-skill',d.skill),level);
 const scenes=el('div',`taste-scenes${d.scenes.length>1?' taste-multi':''}`);
 for(const s of d.scenes){
  const f=el('figure','taste-scene');
  const h=s.art?s.h:134, img=svg('svg',{class:`taste-art${s.code?' taste-art-code':''}`,viewBox:`0 0 360 ${h}`,role:'img','aria-label':`${s.title}. ${s.art?s.alt:s.lines.join(' ')}`});
  const m=/^([A-D]) · (.*)$/.exec(s.title);
  img.append(svg('rect',{class:'taste-art-bg',width:360,height:h,rx:13}),svg('path',{class:'taste-art-rule',d:'M19 41h322'}));
  if(m) img.append(svg('circle',{class:'taste-art-badge',cx:29,cy:22,r:10,'aria-hidden':'true'}),svg('text',{class:'taste-art-letter',x:29,y:26.5,'text-anchor':'middle','aria-hidden':'true'},m[1]),svg('text',{class:'taste-art-label',x:46,y:27,'aria-hidden':'true'},m[2]));
  else img.append(svg('text',{class:'taste-art-label',x:19,y:27,'aria-hidden':'true'},s.title));
  const body=svg('g',{'aria-hidden':'true'});
  if(s.art) for(const a of s.art){const n=shape(a); if(n)body.append(n);}
  else s.lines.forEach((l,i)=>body.append(svg('text',{class:'taste-art-line',x:19,y:69+i*23},l)));
  img.append(body);f.append(img);scenes.append(f);
 }
 visual.append(kicker,scenes);
 const question=el('section','taste-question'); question.setAttribute('aria-labelledby','taste-question');
 const title=el('h2',null,d.q);title.id='taste-question';
 const options=el('fieldset','taste-options'); options.setAttribute('aria-labelledby','taste-question'); options.dataset.count=d.choices.length; if(d.choices.some(c=>c.label.length>9))options.dataset.long='';
 options.append(el('legend','taste-sr','Choose one answer'));
 let chosen=null;const judgment=d.correct===undefined;
 const check=el('button',null,judgment?'See feedback':'Check answer');check.type='button';check.disabled=true;
 d.choices.forEach((o,i)=>{
   const label=el('label','taste-choice'), input=el('input');input.type='radio';input.name='taste-answer';label.append(input,el('span',null,o.label));options.append(label);
   input.addEventListener('change',()=>{chosen=i;check.disabled=false;for(const item of options.querySelectorAll('.taste-choice'))item.classList.toggle('taste-picked',item===label);});
 });
 question.append(title,options); let reasonLabel=null, textarea=null;
 if(d.why){reasonLabel=el('label','taste-reason',`${d.why} `);reasonLabel.append(el('span',null,'(optional)'));textarea=el('textarea');textarea.rows=2;textarea.maxLength=400;textarea.placeholder='One sentence is enough.';reasonLabel.append(textarea);question.append(reasonLabel);}
 const actions=el('div','taste-actions');actions.append(check);question.append(actions);
 check.addEventListener('click',()=>{
  if(chosen===null||options.disabled) return;
  const note=textarea?.value.trim(); options.disabled=true;reasonLabel?.remove();
  const feedback=el('div',`taste-feedback ${judgment?'taste-fb-judge':chosen===d.correct?'taste-fb-right':'taste-fb-wrong'}`);feedback.tabIndex=-1;
  const labels=[...options.querySelectorAll('.taste-choice')];
  if(!judgment){labels[d.correct].classList.add('taste-right');if(chosen!==d.correct)labels[chosen].classList.add('taste-wrong');}
  feedback.append(el('h3',null,judgment?'Something to weigh':chosen===d.correct?'That’s right':'Not quite'),el('p',null,d.choices[chosen].feedback));
  const why=el('p');why.append(el('strong',null,'What to look for: '),document.createTextNode(d.takeaway));feedback.append(why);
  const month=new Date(`${d.reviewed}-01T00:00:00`).toLocaleDateString('en-GB',{month:'short',year:'numeric'});
  const meta=el('p','taste-meta taste-meta-top'), link=el('a',null,principles[d.principle][0]);link.href=`./principles.html#${d.principle}`;
  meta.append(el('strong',null,'Principle: '),link,document.createTextNode('. '),el('strong',null,'Disposition: '),document.createTextNode(`${dispositions[d.disposition][0]}.`));
  const fresh=el('p','taste-meta',d.currency==='current'?`Current practice, last reviewed ${month}. Standards and tools here may change.`:'Timeless: the reasoning should hold as tools change.');
  d.sources.forEach(([label,url],i)=>{fresh.append(document.createTextNode(i?' · ':' Source: '));const a=el('a',null,label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';fresh.append(a);});
  feedback.append(meta,fresh);
  if(note){const p=el('p');p.append(el('strong',null,'Your reason: '),document.createTextNode(note));feedback.append(p);}
  const next=el('button',null,'Next question'); next.type='button';
  next.addEventListener('click',()=>{
    const turn=state.turn+1, due=state.retry.find(r=>r.at<=turn&&r.id!==d.id&&inDomain(r.id,state.domain)), retry=state.retry.filter(r=>r!==due);
    if(!judgment&&chosen!==d.correct&&!retry.some(r=>r.id===d.id))retry.push({at:turn+4,id:d.id});
        state={...state,turn,cursors:{...state.cursors,[state.domain]:(state.cursors[state.domain]??0)+(due?0:1)},retry,review:due?.id??null};
    save();
    render(true);
  });
  question.insertBefore(feedback,actions);actions.replaceChildren(next);feedback.focus();
 });
 root.replaceChildren(picker(),visual,question);
 storage.textContent=canSave?'Progress stays on this browser.':'This browser isn’t saving progress. You can still practise on this page.';
 if(focus)visual.focus();
}
render();
