/* Native controls for static articles using the original site styles. */
(function(){
'use strict';
const q=s=>document.querySelector(s),qa=s=>Array.from(document.querySelectorAll(s));
const menu=q('.header-menu'),nav=q('.header-nav');
function closeMenu(){if(!menu)return;nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Открыть меню')}
menu?.addEventListener('click',()=>{if(nav.classList.contains('open'))closeMenu();else{nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Закрыть меню')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav?.classList.contains('open')){closeMenu();menu.focus()}});
nav?.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
const panel=q('#article-consent'),gate=window.beregAnalytics,settings=q('#article-settings'),status=q('#cookie-status');
function updateHeight(){document.documentElement.style.setProperty('--cookie-banner-height',panel&&!panel.hidden?(panel.getBoundingClientRect().height+24)+'px':'0px')}
function showCookie(){if(!panel)return;panel.hidden=false;updateHeight();panel.focus({preventScroll:true})}
if(panel&&gate){panel.hidden=gate.getChoice()!==null;settings?.addEventListener('click',showCookie);function choose(value){const result=gate.choose(value);if(result.needsReload){location.reload();return}if(!result.persisted&&status){status.hidden=false;status.textContent='Браузер не сохранил выбор. В этом окне он действует, но при следующем посещении плашка может появиться снова.';updateHeight();return}panel.hidden=true;updateHeight()}q('#article-consent-yes')?.addEventListener('click',()=>choose('accepted'));q('#article-consent-no')?.addEventListener('click',()=>choose('denied'));if(typeof ResizeObserver==='function')new ResizeObserver(updateHeight).observe(panel);updateHeight()}
const guide=q('[data-public-guide]');if(guide){const key='moshelovka-bereg:public-article-checks:'+guide.dataset.publicGuide;const inputs=qa('[data-guide-check]');const err=q('#guide-check-error');try{const saved=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(saved))inputs.forEach(input=>input.checked=saved.includes(input.dataset.guideCheck))}catch{}inputs.forEach(input=>input.addEventListener('change',()=>{try{localStorage.setItem(key,JSON.stringify(inputs.filter(c=>c.checked).map(c=>c.dataset.guideCheck)));if(err)err.hidden=true}catch{if(err)err.hidden=false}}))}
const dialog=q('#article-support'),options=q('#support-options'),practice=q('#support-practice');
if(dialog){let step=0;
const steps=[['Посмотрите вокруг','Найдите глазами три предмета рядом с вами. Можно просто мысленно назвать их.'],['Заметьте один звук','Обратите внимание на один звук вокруг. Если удобнее, можно заметить ещё один предмет.'],['Почувствуйте опору','Если удобно, почувствуйте, как стопы касаются пола или спина опирается на стул. Менять положение специально не нужно.']];
function showOptions(){options.hidden=false;practice.hidden=true;step=0;dialog.setAttribute('aria-labelledby','support-title')}
function renderStep(){q('#support-stage').textContent=(step+1)+' из 3';q('#support-step-title').textContent=steps[step][0];q('#support-step-text').textContent=steps[step][1];q('#support-next').textContent=step===2?'Завершить паузу':'Дальше';q('.shore-prompt')?.focus({preventScroll:true})}
qa('[data-open-support]').forEach(btn=>btn.addEventListener('click',()=>{showOptions();dialog.showModal()}));
qa('[data-close-support]').forEach(btn=>btn.addEventListener('click',()=>dialog.close()));
q('#support-practice-start')?.addEventListener('click',()=>{options.hidden=true;practice.hidden=false;dialog.setAttribute('aria-labelledby','support-step-title');step=0;renderStep()});
q('#support-next')?.addEventListener('click',()=>{if(step===2)dialog.close();else{step++;renderStep()}});
q('#support-back')?.addEventListener('click',()=>{if(step===0)showOptions();else{step--;renderStep()}});dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}})}
const filters=q('[data-static-filters]');
if(filters){const input=filters.querySelector('input'),buttons=Array.from(filters.querySelectorAll('.filter-row button')),cards=qa('[data-guide-card]'),empty=q('#static-empty');function norm(v){return v.toLocaleLowerCase('ru').replace(/ё/g,'е')};function refresh(){const tag=buttons.find(b=>b.getAttribute('aria-pressed')==='true')?.textContent||'Все материалы';const words=norm(input.value).trim().split(/\s+/).filter(Boolean);let count=0;cards.forEach(card=>{card.hidden=!(tag==='Все материалы'||card.dataset.tag===tag)||!words.every(w=>norm(card.textContent).includes(w));if(!card.hidden)count++});empty.hidden=count!==0}function select(b){buttons.forEach(x=>{x.setAttribute('aria-pressed',String(x===b));x.classList.toggle('selected',x===b)});refresh()}input.addEventListener('input',refresh);buttons.forEach(b=>b.addEventListener('click',()=>select(b)));q('#static-reset')?.addEventListener('click',()=>{input.value='';select(buttons[0]);input.focus()})}
})();
