import {bank,getDrill} from './drills.js';
const root=document.querySelector('#taste-practice'), storage=document.querySelector('#taste-storage');
const key='taste-progress-v1', initial={turn:0,cursor:0,retry:[],review:null};
const known=id=>bank.some(q=>q.id===id);
let state={...initial}, canSave=true;
try {
 const raw=localStorage.getItem(key);
 if(raw){ const s=JSON.parse(raw); if(Number.isSafeInteger(s.turn)&&s.turn>=0&&Number.isSafeInteger(s.cursor)&&s.cursor>=0&&s.cursor<=s.turn&&Array.isArray(s.retry)&&s.retry.every(r=>r&&known(r.id)&&Number.isSafeInteger(r.at))&&(s.review===null||known(s.review))) state=s; }
} catch {canSave=false;}
const el=(tag,cls,text)=>{ const n=document.createElement(tag); if(cls)n.className=cls; if(text!==undefined)n.textContent=text;return n;};
const svg=(tag,attrs,text)=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag); for(const [k,v] of Object.entries(attrs)) n.setAttribute(k,v); if(text!==undefined)n.textContent=text; return n;};
function render(focus=false){
 const d=bank.find(q=>q.id===state.review)??getDrill(state.cursor);
 const visual=el('section','taste-visual'), visualLabel=`Question ${state.turn+1}${state.review?' · Revisit':''}`;
 visual.tabIndex=-1; visual.setAttribute('aria-label',`${visualLabel}: ${d.skill}. Scenarios.`);
 const kicker=el('div','taste-kicker');kicker.append(el('span',null,visualLabel),el('span',null,d.skill));
 const scenes=el('div',`taste-scenes${d.scenes.length>1?' taste-multi':''}`);
 for(const s of d.scenes){
  const f=el('figure','taste-scene');
  const img=svg('svg',{class:`taste-art${s.code?' taste-art-code':''}`,viewBox:'0 0 360 134',role:'img','aria-label':`${s.title}. ${s.lines.join(' ')}`});
  img.append(svg('rect',{class:'taste-art-bg',width:360,height:134,rx:13}),svg('text',{class:'taste-art-label',x:19,y:27,'aria-hidden':'true'},s.title),svg('path',{class:'taste-art-rule',d:'M19 41h322'}));
  s.lines.forEach((l,i)=>img.append(svg('text',{class:'taste-art-line',x:19,y:69+i*23,'aria-hidden':'true'},l)));f.append(img);scenes.append(f);
 }
 visual.append(kicker,scenes);
 const question=el('section','taste-question'); question.setAttribute('aria-labelledby','taste-question');
 const title=el('h2',null,d.q);title.id='taste-question';
 const options=el('fieldset','taste-options'); options.setAttribute('aria-labelledby','taste-question'); options.dataset.count=d.choices.length;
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
  const feedback=el('div','taste-feedback');feedback.tabIndex=-1;
  feedback.append(el('h3',null,judgment?'Something to weigh':chosen===d.correct?'That’s right':'Not quite'),el('p',null,d.choices[chosen].feedback));
  const why=el('p');why.append(el('strong',null,'What to look for: '),document.createTextNode(d.takeaway));feedback.append(why);
  if(note){const p=el('p');p.append(el('strong',null,'Your reason: '),document.createTextNode(note));feedback.append(p);}
  const next=el('button',null,'Next question'); next.type='button';
  next.addEventListener('click',()=>{
    const turn=state.turn+1, due=state.retry.find(r=>r.at<=turn&&r.id!==d.id), retry=state.retry.filter(r=>r!==due);
    if(!judgment&&chosen!==d.correct&&!retry.some(r=>r.id===d.id))retry.push({at:turn+4,id:d.id});
    state={turn,cursor:state.cursor+(due?0:1),retry,review:due?.id??null};
    try{localStorage.setItem(key,JSON.stringify(state));canSave=true;}catch{canSave=false;}
    render(true);
  });
  question.insertBefore(feedback,actions);actions.replaceChildren(next);feedback.focus();
 });
 root.replaceChildren(visual,question);
 storage.textContent=canSave?'Progress stays on this browser.':'This browser isn’t saving progress. You can still practise on this page.';
 if(focus)visual.focus();
}
render();
