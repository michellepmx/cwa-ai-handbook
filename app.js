const $=s=>document.querySelector(s);
const PAGES={zh:window.LESSONS,en:window.LESSONS_EN};
const UI={
 zh:{skip:'跳到正文',brand:'AI 学习手册',print:'打印本章 ↗',toc:'目录',asideLabel:'贯穿整个课程的问题',asideQ:'AI 可以帮我做什么？<br>我又需要负责什么？',asideSmall:'会用，也会判断、会负责。',
  f1:'更新于 2026.11.30 · 本站由课程负责人与 AI 合作完成；专区页面由各页作者负责。见“关于本站”。',f2:'以本校课堂要求为准。页面中的互动是教学示例，不会调用 AI 模型，也不会保存或提交学生答案。外部网站的内容不由学校审核。',
  f3:'4D 框架与框架图来自 Rick Dakan、Joseph Feller 与 Anthropic 的 AI Fluency 课程材料（CC BY-NC-SA 4.0），本站为适龄改写；基础部分参考 Day of AI（CC BY-NC-SA 4.0）。本站改编自上述材料的部分，按 CC BY-NC-SA 4.0 分享。本站不代表上述机构对 CWA 的认证或背书。原资料链接见各页。',
  goalLabel:'学会这件事',tipLabel:'阅读建议',tip:'先读例子，再看解释。<br>拿不准时，停下来想一想。',glossLink:'术语随手查 ↗',
  think:'想一想',right:'判断正确。',wrong:'再想一想。',sources:'继续阅读 · 资料来源',site:'CWA AI 学习手册',htmlLang:'zh-CN',switchTo:'English',switchLabel:'Switch to English',
  empty:'还有空白的地方。先补充给谁用、任务、依据和结果要求，再整理。',pAud:'给谁用：',pTask:'请完成：',pBound:'依据和边界：',pFmt:'结果要求：',pAsk:'如果缺少重要信息，请先问我。',pAttach:'［请在这里附上实际参考资料］'},
 en:{skip:'Skip to content',brand:'AI Handbook',print:'Print page ↗',toc:'Contents',asideLabel:'The question behind every page',asideQ:'What can AI help me do?<br>What am I responsible for?',asideSmall:'Use it well. Judge it well. Own the result.',
  f1:'Updated 2026-11-30 · This site was made by the course lead together with AI; zone pages are the responsibility of the authors named on each page — see “About”.',f2:'School and classroom requirements take precedence. Interactive parts are teaching examples: they do not call any AI model and do not save or submit answers. External websites are not reviewed by the school.',
  f3:'The 4D framework and diagram come from the AI Fluency course materials by Rick Dakan, Joseph Feller and Anthropic (CC BY-NC-SA 4.0), adapted for school students; the basics draw on Day of AI (CC BY-NC-SA 4.0). The parts of this site adapted from these materials are shared under CC BY-NC-SA 4.0. This site does not imply endorsement of CWA by these organizations. Source links are on each page.',
  goalLabel:'Learning goal',tipLabel:'How to read',tip:'Read the example first, then the explanation.<br>Not sure? Stop and think.',glossLink:'Glossary ↗',
  think:'Think about it',right:'Correct. ',wrong:'Not quite. ',sources:'Further reading · Sources',site:'CWA AI Handbook',htmlLang:'en',switchTo:'中文',switchLabel:'切换到中文',
  empty:'Some fields are still empty. Fill in the audience, task, sources/limits and expected result first.',pAud:'Audience: ',pTask:'Task: ',pBound:'Sources and limits: ',pFmt:'Expected result: ',pAsk:'If important information is missing, ask me first.',pAttach:'[Attach the actual reference materials here]'}
};
function initialLang(){const p=new URLSearchParams(location.search).get('lang');if(p==='en'||p==='zh')return p;try{const s=localStorage.getItem('cwa-lang');if(s==='en'||s==='zh')return s;}catch(e){}return /^zh/i.test(navigator.language||'zh')?'zh':'en';}
let lang=initialLang();if(!PAGES.en)lang='zh';
const t=k=>UI[lang][k];
function applyUI(){document.documentElement.lang=t('htmlLang');document.querySelectorAll('[data-i18n]').forEach(e=>e.textContent=t(e.dataset.i18n));document.querySelectorAll('[data-i18n-html]').forEach(e=>e.innerHTML=t(e.dataset.i18nHtml));const b=$('#lang');b.textContent=t('switchTo');b.setAttribute('aria-label',t('switchLabel'));$('#chapters').setAttribute('aria-label',t('toc'));}
function nav(L,idx){let html='',g=null;L.forEach((x,i)=>{if(x.group!==g){g=x.group;html+=`<div class="nav-group">${g}</div>`;}html+=`<a href="#${x.id}" ${i===idx?'class="active" aria-current="page"':''}><em>${String(i+1).padStart(2,'0')}</em><span>${x.label}</span></a>`;});return html;}
function quizHTML(q,i,n){return `<section class="quiz"><div class="example-label">${n>1?t('think')+' · '+(i+1):t('think')}</div><h3>${q.q}</h3><div class="options">${q.options.map((x,k)=>`<button class="option" data-answer="${k}">${String.fromCharCode(65+k)}. ${x}</button>`).join('')}</div><div class="feedback" role="status"></div></section>`;}
function bindQuiz(box,q){box.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{box.querySelectorAll('[data-answer]').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');box.querySelector('.feedback').textContent=(Number(b.dataset.answer)===q.correct?t('right'):t('wrong'))+q.explain;});}
// 按题目文字做固定洗牌：每次打开顺序一致，但正确选项不总在同一位置
function shuffle(q){let h=2166136261;for(const c of q.q){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0;}const rnd=()=>{h=(h+0x6D2B79F5)>>>0;let x=h;x=Math.imul(x^x>>>15,x|1);x^=x+Math.imul(x^x>>>7,x|61);return((x^x>>>14)>>>0)/4294967296;};const idx=q.options.map((_,i)=>i);for(let i=idx.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]];}return {...q,options:idx.map(i=>q.options[i]),correct:idx.indexOf(q.correct)};}
function setup(id){
  if(id==='terms'){const f=$('#term-filter');f.oninput=()=>{const v=f.value.trim().toLowerCase();document.querySelectorAll('#term-list .term').forEach(x=>x.hidden=v&&!x.dataset.k.includes(v)&&!x.textContent.toLowerCase().includes(v));document.querySelectorAll('#term-list .term-group').forEach(g=>g.hidden=!g.querySelector('.term:not([hidden])'));};}
  if(id==='description'){$('#compose').onclick=()=>{const v=k=>document.getElementById(k).value.trim();const o=$('#prompt-output');if(!v('audience')||!v('task')||!v('boundary')||!v('format')){o.textContent=t('empty');return;}o.textContent=`${t('pAud')}${v('audience')}\n${t('pTask')}${v('task')}\n${t('pBound')}${v('boundary')}\n${t('pFmt')}${v('format')}\n${t('pAsk')}\n\n${t('pAttach')}`;};}
}
function render(){const L=PAGES[lang];const id=location.hash.slice(1)||'home';let idx=L.findIndex(x=>x.id===id);if(idx<0)idx=0;const l=L[idx];
$('#chapters').innerHTML=nav(L,idx);$('#goal').textContent=l.goal;
$('#content').innerHTML=`<article><div class="opening"><div class="eyebrow">${l.en}</div><h1 class="chapter-title">${l.title.replace('\n','<br>')}</h1><p class="lead">${l.lead}</p></div>${l.body}${l.sources&&l.sources.length?`<div class="sources"><strong>${t('sources')}</strong>${l.sources.map(x=>`<a href="${x[1]}" target="_blank" rel="noopener noreferrer">${x[0]} ↗</a>`).join('')}</div>`:''}<div class="next">${idx?`<a href="#${L[idx-1].id}">← ${L[idx-1].label}</a>`:''}${idx<L.length-1?`<a href="#${L[idx+1].id}">${L[idx+1].label} →</a>`:''}</div></article>`;
const qs=(l.quizzes||[]).map(shuffle);document.querySelectorAll('.qslot').forEach(slot=>{const i=Number(slot.dataset.i),q=qs[i];if(!q)return;slot.innerHTML=quizHTML(q,i,qs.length);bindQuiz(slot,q);});
document.title=l.label+' · '+t('site');setup(l.id);}
$('#lang').onclick=()=>{lang=lang==='zh'?'en':'zh';try{localStorage.setItem('cwa-lang',lang);}catch(e){}const u=new URL(location.href);u.searchParams.set('lang',lang);history.replaceState(null,'',u);applyUI();render();};
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);$('#reading').focus({preventScroll:true});});
$('#print').onclick=()=>window.print();
if(!PAGES.en)$('#lang').hidden=true;
applyUI();render();
