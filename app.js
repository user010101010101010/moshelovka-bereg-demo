'use strict';
const app=document.querySelector('#app'),modal=document.querySelector('#modal'),toast=document.querySelector('#toast'),menu=document.querySelector('#menu'),links=document.querySelector('#links');
const paths={
 down:'M5 9l7 7 7-7',edit:'M13 6l5 5M3 21l5-1L21 7a2 2 0 0 0-5-5L3 15z',
 shield:'M12 2c3 2 6 3 9 3v6c0 5-4 9-9 11-5-2-9-6-9-11V5c3 0 6-1 9-3Zm-4 10 3 3 5-6',
 check:'M4 12l5 5L20 6',plus:'M5 12h14M12 5v14',close:'M5 5l14 14M5 19 19 5',
 chat:'M20 14a4 4 0 0 1-4 4H9l-6 4V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v7ZM7.5 9h9M7.5 13h6',
 lock:'M6 10h12q2 0 2 2v7q0 2-2 2H6q-2 0-2-2v-7q0-2 2-2ZM7 10V7a5 5 0 0 1 10 0v3M12 14v3',
 back:'M15 5l-7 7 7 7',link:'M14 3h7v7M21 3 11 13M18 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5',
 list:'M9 5h11M9 12h11M9 19h11M3 5h1M3 12h1M3 19h1'
};
const icon=k=>`<svg aria-hidden="true" class="icon" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`;
const art=i=>`<span aria-hidden="true" class="art" style="--x:${i*100/3}%"></span>`;
const btn=(text,action,alt=false)=>`<button class="btn${alt?' alt':''}" data-do="${action}">${text}</button>`;
const link=(text,href,style='textlink')=>`<a href="#${href}" class="${style}">${text}</a>`;
const back=(text='На главную',href='home')=>link(icon('back')+text,href,'back');
const hint=t=>`<div class="hint">${icon('lock')}<span>${t}</span></div>`;
const areas=[
 ['Финансовая безопасность','Как связаться с банком и защитить свои деньги.','Подскажем, как проверить операции, сообщить банку о случившемся и выяснить, можно ли оспорить списание. Если на вас оформили кредит, в плане будут отдельные шаги для обращения к кредитору.'],
 ['Юридические действия','Как собрать доказательства и обратиться в полицию.','Поможем составить хронологию событий, собрать переписку и чеки. В плане будет инструкция, как подготовить заявление и сохранить подтверждение его приёма.'],
 ['Цифровая безопасность','Как вернуть доступ к аккаунтам и защитить данные.','Разберём, с какого аккаунта начать восстановление, как проверить активные сеансы и настроить дополнительную защиту при входе.'],
 ['Эмоциональная поддержка','Как справиться с тревогой и найти поддержку.','Предложим способ сделать паузу, подобрать слова для разговора с близким человеком и найти психологическую помощь. Поделиться можно только тем, чем вы готовы.']
];
const types=['Телефонный звонок','Поддельный сайт или ссылка','Взлом аккаунта','Кредит без моего ведома','Обман при покупке','Другая ситуация'];
const samples=[
 'Мне позвонили от имени банка и предложили перевести деньги на «безопасный счёт».',
 'Я получил ссылку на страницу, похожую на сайт банка. На ней просили ввести данные карты.',
 'Знакомые сообщили, что с моего аккаунта им приходят просьбы перевести деньги.',
 'Я получил уведомление о займе, который не оформлял.',
 'Продавец предложил оплатить заказ по ссылке вне торговой площадки, а затем перестал отвечать.',
 'Мне предложили внести предоплату за услугу и перестали отвечать на вопросы.'
];
const questions=[
 ['Что произошло?',types],
 ['Когда это случилось?',['Только что','Сегодня','В течение последней недели','Больше недели назад','Не помню точно']],
 ['Были ли финансовые потери?',['Да, я перевёл деньги','Да, деньги списали без моего согласия','Нет, деньги на месте','Пока не знаю']],
 ['Какие действия уже предприняты?',['Связался с банком','Сохранил доказательства','Подал заявление в полицию','Сменил пароли','Пока ничего из этого']],
 ['Какая помощь необходима сейчас?',['Защитить деньги','Разобраться с заявлениями','Восстановить доступ к аккаунтам','Справиться с переживаниями','Не знаю, с чего начать']]
];
const refs={
 bank:['Банк России — Защита от мошенничества','https://www.cbr.ru/information_security/pmp/'],
 debit:['Банк России — Незаконное списание денег','https://www.cbr.ru/Reception/TopicalMessage/Page/3402'],
 loan:['Банк России — Кредит без вашего согласия','https://www.cbr.ru/Reception/TopicalMessage/Page/10861'],
 dispute:['Банк России — Как оспорить кредитную историю','https://www.cbr.ru/ckki/osparivanie-kreditnoy-istorii'],
 police:['Официальный сайт МВД России','https://мвд.рф/'],
 safe:['Госуслуги — защита от мошенников','https://www.gosuslugi.ru/scammer_protection'],
 mind:['Психологическая помощь МЧС','https://psi.mchs.gov.ru/']
};
const resources=keys=>`<div class="resources">${keys.map(k=>`<a href="${refs[k][1]}" target="_blank" rel="noopener noreferrer">${icon('link')}${refs[k][0]}</a>`).join('')}</div>`;
const initial=()=>({report:null,draft:null,plan:null});
const storageKey='moshelovka-bereg-concept-v1';
let state=initial(),volatile=false,timer,selected=0;
try{state=JSON.parse(localStorage.getItem(storageKey))||initial()}catch{volatile=true}
function save(){try{localStorage.setItem(storageKey,JSON.stringify(state))}catch{volatile=true}}

const go=target=>{if(location.hash==='#'+target)render();else location.hash=target};
const page=()=>location.hash.slice(1)||'home';

const cases=[
 ['Перевод денег',[0,1,0,[4],[0]],['bank','statement','proof']],
 ['Взлом аккаунта',[2,0,2,[4],[2]],['access','sessions','proof']],
 ['Чужой кредит',[3,2,2,[4],[1]],['loan','proof','police']]
];
let example=0,filter='all';

const steps=t=>`<ol class="steps">${t.steps.map(s=>`<li>${s}</li>`).join('')}</ol>`;
const startLabel=()=>state.plan?'Открыть мой план':state.draft?'Продолжить анкету':state.report!==null?'К моему сообщению':'Составить план';
function sampleTasks(){
 const [,answers,ids]=cases[example],tasks=tasksFor(answers);
 return ids.map((id,i)=>{const t=tasks.find(x=>x.id===id);return `<details ${i===0?'open':''} class="example-task" name="example-list"><summary>${art(t.group)}<span>${t.title}</span>${icon('down')}</summary><div class="example-steps">${steps(t)}${resources(t.links)}</div></details>`}).join('')
}
const guides=[
 ['Защитить деньги','Свяжитесь с банком',0,'bank'],
 ['Подать заявление','Обратитесь в полицию',0,'police'],
 ['Вернуть доступ к аккаунту','Восстановите доступ',1,'access'],
 ['Найти поддержку','Поговорите с близким человеком',0,'support']
];
function showGuide(i){
 const [,subtitle,eg,id]=guides[i];
 const t=tasksFor(cases[eg][1]).find(item=>item.id===id);
 if(id==='bank'){
  t.steps[1]='Объясните, перевели ли вы деньги сами или заметили чужое списание. Уточните, как заблокировать карту и подать заявление в банк.';
  t.links=['bank','debit'];
 }
 modal.innerHTML=`<button class="close" aria-label="Закрыть" data-do="close">${icon('close')}</button>${art(i)}<h2 id="modal-title">${subtitle}</h2>${steps(t)}${resources(t.links)}<div class="actions">${btn(startLabel(),'start')}</div>`;
 modal.showModal()
}
function samplePanel(){
 return `<section class="small demo-view">${back()}<div class="panel">
 <h1>Пример плана</h1>
 <p>Выберите ситуацию и посмотрите, с чего можно начать.</p>
 <div class="example">
 <div class="switches" role="group" aria-label="Пример ситуации">${['Перевёл деньги','Взломали аккаунт','Оформили кредит'].map((text,i)=>`<button data-do="example:${i}" aria-pressed="${example===i}">${text}</button>`).join('')}</div>
 <div id="examples" aria-live="polite">${sampleTasks()}</div></div>
 <div class="actions">${btn(startLabel(),'start')}</div></div></section>`
}
function home(){
 const progress=state.plan?progressInfo():null,current=progress?.next;
 return `<section class="hero" aria-label="Помощь после мошенничества">
 ${progress?`<h1>${current?'Продолжим':'Все шаги'} <span>${current?'ваш план?':'выполнены'}</span></h1><p>${current?'Следующий шаг — «'+current.title+'».':'Ваши инструкции и история выполнения доступны в личном кабинете.'}</p>${progress.stats}`:
 state.draft?`<h1>Продолжим <span>с вопроса ${state.draft.step+1}?</span></h1><p>Ваши ответы сохранены. Всего в анкете пять вопросов.</p>`:
 `<h1>Что делать после <span>мошенничества?</span></h1>
 <p>Ответьте на 5 вопросов. «Берег» составит для вас пошаговый план&nbsp;— от звонка в банк до&nbsp;заявления в полицию.</p>`}
 <div class="actions">${btn(startLabel(),'start')}${link('Посмотреть пример','example','btn alt')}</div>
 </section>
 <div class="guides">
 <h2>Чем мы поможем</h2>
 <div class="guide-grid">${guides.map(([title],i)=>`<button class="guide" data-do="area:${i}" aria-haspopup="dialog">${art(i)}<span>${title}</span>${icon('plus')}</button>`).join('')}</div>
 </div>
 <div class="walkthrough">
 <section class="how"><h2 tabindex="-1">Как это работает</h2>
 <ol>${[
 ['Расскажите о случившемся','Выберите, что произошло и что вы уже сделали. Имя и банковские данные не нужны.'],
 ['Откройте свой план','Начните с самого срочного. В каждом задании есть инструкция и ссылки на официальные службы.'],
 ['Отмечайте готовые шаги','План сохраняется в этом браузере. Продолжить можно в личном кабинете.']
 ].map(([title,body],i)=>`<li><span>${i+1}</span><div><h3>${title}</h3><p>${body}</p></div></li>`).join('')}</ol></section>
 <section class="report-callout">${icon('chat')}<h2>Хотите предупредить других?</h2>
 <p>В «Мошеловке» можно рассказать, как вас пытались обмануть. После сообщения вы сможете сразу перейти к личному плану.</p>
 ${link('Сообщить о мошеннике','report','btn')}
 </section></div>
 <section class="common"><h2>Частые вопросы</h2>
 <div>${[
 ['Можно получить план без сообщения?','Да. Нажмите «Составить план» и ответьте на пять вопросов. Если вы уже выбрали пример сообщения в «Мошеловке», с вашего согласия мы пропустим первый вопрос.'],
 ['Кто увидит мои ответы?','Демоверсия сохраняет ответы и отметки в этом браузере. На общем устройстве после показа откройте личный кабинет и нажмите «Сбросить демо».'],
 ['Можно ли вернуть деньги?','Сервис не может отменить перевод или гарантировать возврат денег. Если заметили списание, сразу свяжитесь с банком по официальному номеру.']
 ].map(([title,desc])=>`<details><summary>${title}${icon('down')}</summary><p>${desc}</p></details>`).join('')}</div></section>`
}

function options(list,answer,multi=false){return `<div class="choices">${list.map((text,i)=>`<label class="choice"><input name="choice" type="${multi?'checkbox':'radio'}" value="${i}" ${(multi?answer.includes(i):answer===i)?'checked':''}><span>${text}</span></label>`).join('')}</div>`}
function report(){return `<section class="medium report">${back()}<div class="panel">
<h1>Сообщить о мошеннике</h1><p>Выберите пример. В демоверсии сообщения никуда не отправляются.</p>
<div class="report-grid">${options(types,selected)}
<div class="preview"><h2>Ваше сообщение</h2><p id="sample" aria-live="polite">${samples[selected]}</p>
<div class="actions">${btn('Отправить сообщение','send')}</div></div></div></div></section>`}
function received(){return `<section class="small">${back()}<div class="panel">
<div class="success">${icon('check')}</div><h1>Сообщение получено</h1><p>Это пример. Реальное обращение не отправлено.</p>
<h2 class="sub">Составим план действий?</h2><p>Разрешите «Берегу» учесть ваш ответ, чтобы пропустить первый вопрос.</p>
<label class="consent"><input type="checkbox" id="reuse"><span>Учесть мой ответ «${types[state.report]}»</span></label>
<div class="actions">${btn('Составить мой план','afterReport')}${link('Вернуться на главную','home','btn alt')}</div>
</div></section>`}
function begin(reuse=false,edit=false){
 state.draft={a:edit?JSON.parse(JSON.stringify(state.plan.a)):[reuse?state.report:null,null,null,[],[]],step:reuse?1:0,reuse,edit,from:page()};
 save();go('question')
}
function question(){
 const {a,step:i,reuse,edit}=state.draft;
 const [q,list]=questions[i];
 const subtitles=['Выберите ближайший вариант.','Достаточно примерного срока.','Точная сумма не нужна.','Отметим эти шаги выполненными. Можно выбрать несколько.','Выберите одно или несколько направлений.'];
 return `<section class="small questions">
 <div class="split qtools"><button class="back" data-do="prev">${icon('back')}Назад</button>${link(edit?'Вернуться к плану':volatile?'На главную':'Продолжить позже',edit?'plan':'home')}</div>
 <div class="panel"><div class="split counter"><span>Вопрос ${i+1} из 5</span></div>
 <div class="qprogress" role="progressbar" aria-label="Анкета" aria-valuenow="${20*(i+1)}">${questions.map((_,n)=>`<i class="${n<=i?'active':''}"></i>`).join('')}</div>
 <h1>${q}</h1>
 ${reuse&&i===1?`<div class="preview">Из сообщения · ${types[a[0]]} <button class="textlink" data-do="prev">Изменить</button></div>`:''}
 ${i>=3?`<p class="intro">${subtitles[i]}</p>`:''}
 ${i<3?`<div class="choices">${list.map((text,v)=>`<button class="choice auto" data-do="answer:${v}" aria-pressed="${a[i]===v}">${text}${icon(a[i]===v?'check':'down')}</button>`).join('')}</div>`:
 options(list,a[i],true)+`<div class="actions"><button class="btn" data-do="next" ${!a[i].length?'disabled':''}>${i===4?(edit?'Обновить план':'Составить план'):'Далее'}</button></div>`}
 </div></section>`
}

function choose(input){
 const val=Number(input.value);
 if(page()==='report'){selected=val;document.querySelector('#sample').textContent=samples[val];return}
 if(page()!=='question'||!state.draft)return;
 const {step:i,a}=state.draft;
 if(i<3)a[i]=val;
 else{
  const items=[...app.querySelectorAll('input[name=choice]')];
  if(input.checked)for(let field of items)if((val===4&&field!==input)||(val!==4&&field.value==='4'))field.checked=false;
  a[i]=items.filter(x=>x.checked).map(x=>Number(x.value))
 }
 app.querySelector('[data-do=next]').disabled=i>=3&&!a[i].length;save()
}
function move(delta){
 const d=state.draft;
 if(delta<0&&d.step===0){if(!d.edit&&d.a[0]===null){state.draft=null;save()}go(d.from==='received'?'received':d.edit?'plan':'home');return}
 if(delta>0&&d.step===4){finish();return}
 d.step+=delta;if(!d.step)d.reuse=false;save();render()
}


// Each task keeps a stable identifier so that completed steps survive a plan update.
function tasksFor(a){
 const [type,time,loss,actions,needs]=a, recent=time<2, lost=loss<2,loan=type===3;
 const groups=[[],[],[],[]];
 function add(group,id,title,desc,steps,links,prior=null){groups[group].push({group,id,title,desc,steps,links,prior})}
 const evidence=['номер звонящего, время и список звонков','адрес сайта и снимок страницы, если он уже есть','уведомления о входе и сообщения знакомых','письма от кредитора и копии документов','объявление, переписку и данные заказа','переписку и сведения об участниках'][type];
 if(!loan||lost||loss===3||needs.includes(0)||actions.includes(0)){
 const title=lost?'Свяжитесь с банком':loss===3?'Проверьте, были ли списания':'Проверьте безопасность счёта';
 const first=loss===0?'Расскажите, что совершили перевод под влиянием обмана. Уточните, можно ли остановить его и как оформить обращение. Возврат денег не гарантирован.':loss===1?'Сообщите о списании без вашего согласия. Заблокируйте карту и уточните, как сразу подать заявление о несогласии с операцией.': 'Проверьте историю операций. Если передали реквизиты или заметили незнакомое списание, сразу свяжитесь с банком и заблокируйте скомпрометированную карту.';
 add(0,'bank',title,lost?(recent?'Сразу сообщите банку об операции и уточните, как защитить счёт.':'Сообщите о случившемся и запросите выписку за нужный период.'):'Проверьте операции и уточните у банка, как ограничить доступ к деньгам.',
 [lost?'Прекратите разговор с незнакомцем. Позвоните в банк по номеру на обороте карты или откройте поддержку в официальном приложении.':'Откройте приложение банка на доверенном устройстве. Не переходите по ссылкам из сообщений.',
 first,'Уточните у банка, нужно ли ограничить доступ к онлайн-банку и перевыпустить карту. Сохраните номер обращения, если оно создано.'],loss===1?['debit','bank']:['bank'],0)
 }
 if(loan)add(0,'loan','Сообщите кредитору о чужом займе','Запросите документы по договору, который вы не заключали.',[
 'Сверьте название кредитора с данными в кредитной истории. Найдите его контакты на официальном сайте.',
 'Если не заключали договор, письменно сообщите об этом банку или микрофинансовой организации. Запросите копию договора и приложений.',
 'Сохраните копию обращения и ответ. Оспорьте неверную запись в бюро кредитных историй, где она хранится.'
 ],['loan','dispute']);
 if(lost||needs.includes(0))add(0,'statement','Запросите выписку по счёту','Сохраните сведения об операциях для дальнейших обращений.',[
 'Выберите нужный счёт в приложении банка или обратитесь в отделение.',
 'Запросите выписку за период, включающий день происшествия. Проверьте сумму, дату и получателя перевода.',
 'Сохраните выписку в защищённом месте. Никому не передавайте пароли или коды из сообщений.'
 ],['debit']);
 add(1,'proof','Соберите доказательства',recent?'Сохраните сведения, пока детали свежи в памяти.':'Восстановите ход событий по сообщениям и уведомлениям.',[
 'Запишите, когда и как с вами связались, что предложили и какие действия вы совершили.',
 'Сохраните '+evidence+'. Не открывайте подозрительную ссылку повторно.',
 lost?'Приложите чек или выписку. Сохраните оригиналы и сделайте резервную копию.':'Сложите материалы в отдельную папку. Сохраните оригиналы без изменений.'
 ],['police'],1);
 if(lost||loan||type===2||needs.includes(1)||actions.includes(2))
 add(1,'police','Подайте заявление в полицию','Опишите события по порядку и приложите копии материалов.',[
 'Укажите, что произошло, когда вы это заметили и как с вами связались. Отделяйте известные факты от предположений.',
 'Возьмите документ, удостоверяющий личность, и собранные материалы. Обратитесь в ближайшее отделение полиции.',
 'При личной подаче получите талон-уведомление. Сохраните его вместе с копией заявления.'
 ],['police',loan?'loan':'bank'],2);
 add(2,'access',type===2?'Верните доступ к аккаунту':type===1?'Смените пароль, введённый на сайте':'Проверьте защиту аккаунтов',
 type===2?'Начните с восстановления доступа к почте и взломанному сервису.':'Проверьте пароли и устройства, с которых выполнен вход.',[
 'С доверенного устройства откройте официальный сайт или приложение. Начните с электронной почты, если она нужна для восстановления входа.',
 'Если войти не получается, воспользуйтесь восстановлением доступа или обратитесь в официальную поддержку сервиса.',
 'Установите уникальный пароль для затронутого аккаунта и всех мест, где вы его повторяли. Проверьте почту и телефон для восстановления.'
 ],['safe'],3);
 if(type===2||type===1||needs.includes(2)||actions.includes(3))add(2,'sessions','Завершите незнакомые сеансы','Ограничьте доступ с чужих устройств и настройте подтверждение входа.',[
 'В настройках безопасности сервиса откройте список активных устройств или сеансов.',
 'Завершите незнакомые сеансы. Если есть сомнения, выйдите на всех других устройствах.',
 'Включите двухфакторную аутентификацию. Проверьте последние действия в аккаунте.'+(type===2?' Предупредите близких о возможных сообщениях от вашего имени.':'')
 ],['safe']);
 add(3,'support','Поговорите с близким человеком','Выберите того, кто сможет выслушать без осуждения.',[
 'Дайте себе время. Можно начать с короткого сообщения человеку, которому вы доверяете.',
 'Например, «Меня обманули. Мне сейчас трудно об этом говорить. Можешь просто побыть со мной?»',
 'Если нужно, попросите о конкретной помощи. Например, вместе позвонить в банк или проверить список действий.'
 ],['mind']);
 if(needs.includes(3))add(3,'psych','Найдите психологическую поддержку','Выберите подходящий способ обратиться к психологу.',[
 'Откройте официальный сайт службы психологической помощи МЧС России.',
 'Выберите формат, который вам удобнее. На сайте есть телефон психологической помощи и консультации в личном кабинете.',
 'Начните с того, что вас беспокоит сейчас. Вы можете не описывать все подробности случившегося.'
 ],['mind']);
 const order=[...new Set([...(lost||loan?[0]:type===2?[2]:[]),...needs.filter(n=>n<4),0,1,2,3])];
 return order.flatMap(i=>groups[i])
}
function finish(){
 const d=state.draft, prev=d.edit?state.plan:null, done={}, tasks=tasksFor(d.a);
 for(const t of tasks){
  if(prev?.done[t.id]&&prev.done[t.id]!=='prior')done[t.id]=prev.done[t.id];
  else if(d.a[3].includes(t.prior))done[t.id]='prior'
 }
 filter="all";state.plan={a:d.a,done};state.draft=null;save();go('plan')
}
function progressInfo(){
 const p=state.plan,tasks=tasksFor(p.a),finished=tasks.filter(t=>p.done[t.id]),next=tasks.find(t=>!p.done[t.id]),n=finished.length;
 const pct=Math.round(100*n/tasks.length);
 const stats=`<div class="stats"><div class="split"><strong>Выполнено ${n} из ${tasks.length}</strong></div><div class="progress" role="progressbar" aria-label="Прогресс выполнения плана" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div></div>`;
 return {p,tasks,finished,next,stats}
}
const status=done=>`<span class="status ${done?'done':''}">${done?icon('check')+(done==='prior'?'Выполнено ранее':'Выполнено'):'К выполнению'}</span>`;
function noPlan(account){
 return `<section class="small">${back()}<div class="panel"><h1>${state.draft?'Продолжим с того же места?':state.report!==null?'Сообщение уже подготовлено':'Составьте план восстановления'}</h1>
 <p>${state.draft?'Ваши ответы сохранены. Вы остановились на вопросе '+(state.draft.step+1)+' из 5.':'Ответьте на несколько вопросов. Здесь появятся ваши задания, прогресс и история выполнения.'}</p>
 <div class="actions">${btn(state.draft?'Продолжить анкету':state.report!==null?'К сообщению':'Составить мой план','start')}${link('На главную','home','btn alt')}</div>
 ${account&&(state.draft||state.report!==null)?'<button class="textlink" data-do="reset">Сбросить демо</button>':''}</div></section>`
}
function plan(){
 if(!state.plan)return noPlan(false);
 const {p,tasks,finished,next,stats}=progressInfo();
 const current=filter==='done'?finished:filter==='todo'?tasks.filter(t=>!p.done[t.id]):tasks;
 const sorted=[...current].sort((a,b)=>Number(!!p.done[a.id])-Number(!!p.done[b.id]));
 const categories=[...new Set(sorted.map(t=>t.group))];
 return `<section class="workspace">
 <div class="planhead"><h1>Мой план действий</h1><button class="textlink" data-do="edit">${icon('edit')}Изменить ответы</button></div>
 <div class="tasklist">
 <div class="plan-controls">${stats}
 <div class="switches" role="group" aria-label="Статус заданий">${[['all','Все'],['todo','Осталось'],['done','Готово']].map(([id,text])=>`<button aria-pressed="${filter===id}" data-do="filter:${id}">${text}</button>`).join('')}</div></div>
 ${categories.map(i=>`<section class="taskgroup" id="group${i}"><div class="topic">${art(i)}<h2>${guides[i][0]}</h2></div>
 ${sorted.filter(t=>t.group===i).map(t=>`<div class="taskwrap"><button class="quick-check" aria-label="${p.done[t.id]?'Снять отметку':'Выполнить'} · ${t.title}" aria-pressed="${!!p.done[t.id]}" data-do="toggle:${t.id}"><span class="taskdot ${p.done[t.id]?'checked':''}">${p.done[t.id]?icon('check'):''}</span></button>
 <details name="plan-section" class="action-card" data-task="${t.id}" ${t===next?'open':''}>
 <summary><strong>${t.title}</strong>${icon('down')}</summary>
 <div class="expanded">${steps(t)}${resources(t.links)}
 <div class="actions">${btn(p.done[t.id]?'Отменить отметку':icon('check')+'Завершить шаг','toggle:'+t.id,!!p.done[t.id])}${link('Подробнее','task/'+t.id)}</div></div>
 </details></div>`).join('')}</section>`).join('')||`<div class="panel empty"><h3>${next?'Пока нет выполненных заданий':'Все задания выполнены'}</h3>${btn('Все задания','filter:all',true)}</div>`}
 </div></section>`
}

function updateTasks(id){
 const p=state.plan;
 const previous=p.done[id],prior=tasksFor(p.a).find(t=>t.id===id).prior;
 if(previous){
  delete p.done[id];
  if(p.a[3].includes(prior)){
   p.a[3]=p.a[3].filter(n=>n!==prior);
   if(!p.a[3].length)p.a[3]=[4]
  }
 }else p.done[id]=Date.now();
 save();
 const {next,finished,tasks}=progressInfo();
 if(page().startsWith('task/')){
  render();
  if(!previous){
   const el=app.querySelector('.detail .panel');
   el.insertAdjacentHTML('afterbegin',`<div class="saved-msg">${icon('check')} Выполнено ${finished.length} из ${tasks.length}${next?' · Дальше — «'+next.title+'»':' · План завершён'}</div>`);
   el.querySelector('.saved-msg').after(el.querySelector('.actions'));el.querySelector('.actions').classList.add('upfront')
  }
 }else{
  render(true);
  const target=next&&filter!=='done'?app.querySelector('[data-task="'+next.id+'"]'):null;
  if(target){
   target.scrollIntoView({block:'start'});target.querySelector('summary').focus({preventScroll:true})
  }else app.querySelector('.tasklist').scrollIntoView({block:'start'});
 }
 clearTimeout(timer);
 toast.innerHTML=`<span>${previous?'Отметка снята':next?'Выполнено '+finished.length+' из '+tasks.length:'План выполнен'}</span>${previous?'':`<button data-do="toggle:${id}">Отменить</button>`}`;
 timer=setTimeout(()=>toast.textContent='',4400)
}

function detail(id){
 if(!state.plan)return noPlan(false);
 const {p,tasks,next}=progressInfo(), t=tasks.find(t=>t.id===id);
 if(!t)return plan();
 const done=p.done[id];
 return `<section class="small detail">${back('К плану','plan')}<article class="panel"><div class="topic"><div class="row">${art(t.group)}<b>${areas[t.group][0]}</b></div>${status(done)}</div>
 <h1>${t.title}</h1><p>${t.desc}</p>
 <ol class="steps">${t.steps.map(s=>`<li>${s}</li>`).join('')}</ol>
 ${resources(t.links)}
 <div class="actions">${done?(next?link('Следующее задание','task/'+next.id,'btn'):link('Посмотреть историю','account','btn')):btn(icon('check')+'Отметить выполненным','toggle:'+id)}
 ${done?btn('Отменить отметку','toggle:'+id,true):link('Ко всем заданиям','plan','btn alt')}</div></article></section>`
}
function account(){
 if(!state.plan)return noPlan(true);
 const {p,finished,next,stats}=progressInfo();
 const date=v=>v==='prior'?'До составления плана':new Date(v).toLocaleString('ru-RU',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
 const history=finished.sort((a,b)=>(Number(p.done[b.id])||0)-(Number(p.done[a.id])||0)).map(t=>`<a class="item" href="#task/${t.id}">${icon('check')}<span>${t.title}</span><small>${date(p.done[t.id])}</small></a>`).join('');
 return `<section class="medium">${back()}<h1>Личный кабинет</h1>
 <div class="panel summary group"><h2>${types[p.a[0]]}</h2>${stats}
 <p>${next?'Следующий шаг · '+next.title:'Вы выполнили все задания плана.'}</p>
 <div class="actions">${next?link('Продолжить','task/'+next.id,'btn'):''}${link('Открыть план','plan','btn alt')}</div></div>
 <h2 class="heading">История выполнения</h2><div class="panel history">${history||'<p>Здесь появятся задания, которые вы отметите выполненными.</p>'}</div>
 ${hint(volatile?'Сохранение в этом браузере отключено.':'План и история хранятся только в этом браузере.')}<div class="actions">${btn('Изменить ответы','edit',true)}<button class="textlink" data-do="reset">Сбросить демо</button></div></section>`
}
function about(){return `<section class="small">${back()}<div class="panel"><span class="badge">Концепт сотрудничества</span><h1>Берег × Мошеловка</h1>
 <p>Это прототип того, как на «Мошеловке» могла бы работать помощь «Берега» после мошенничества. Интеграция пока не запущена.</p>
 <h2 class="sub">От сообщения к плану</h2>
 <p>В демоверсии можно выбрать готовый пример сообщения. С вашего согласия «Берег» учтёт тип мошенничества и пропустит первый вопрос. Составить план можно и без сообщения.</p>
 <h2 class="sub">Что сохраняется</h2><p>Варианты ответов и отметки о выполнении хранятся в этом браузере. В личном кабинете можно сбросить демо. Мы не запрашиваем имена, номера карт и контакты.</p>
 <h2 class="sub">Если вам нужна помощь сейчас</h2><p>Если со счёта пропали деньги, сразу свяжитесь со своим банком по официальному номеру. Сообщение в демоверсии не заменяет обращение в банк или полицию. Возврат денег не гарантирован.</p>
 ${resources(['bank','police','safe','mind'])}<div class="actions">${btn(startLabel(),'start')}${link('Сообщить о мошеннике','report','btn alt')}</div></div></section>`}


function openModal(title,content,actions,idx=null){
 modal.innerHTML=`<button class="close" aria-label="Закрыть" data-do="close">${icon('close')}</button>${idx!==null?art(idx):''}<h2 id="modal-title">${title}</h2><p>${content}</p><div class="actions">${actions}</div>`;
 modal.showModal()
}
function run(action){
 const [key,id]=action.split(':');
 if(modal.open)modal.close();
 switch(key){
  case 'example':{
   example=Number(id);
   document.querySelectorAll('.example .switches button').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===example)));
   document.getElementById('examples').innerHTML=sampleTasks();break
  }
  case 'answer':{
   const d=state.draft;d.a[d.step]=Number(id);move(1);break
  }
  case 'filter':{
   filter=id;render(true);
   const target=app.querySelector('.tasklist .switches');
   target.querySelector('[aria-pressed=true]').focus({preventScroll:true});
   if(target.getBoundingClientRect().top<0)target.scrollIntoView({block:'start'});
   break
  }


  case 'start':if(state.plan)go('plan');else if(state.draft)go('question');else if(state.report!==null)go('received');else begin();break;
  case 'area':showGuide(Number(id));break;
  case 'send':state.report=selected;save();go('received');break;
  case 'afterReport':{
   const use=document.querySelector('#reuse').checked;
   if(state.plan||state.draft)openModal('Начать новый план?','Новый пример заменит текущий план, ответы и историю в этом браузере.',btn('Начать заново','replace:'+(use?1:0))+btn('Отмена','close',true));
   else begin(use);break
  }
  case 'replace':state.plan=null;begin(id==='1');break;
  case 'prev':move(-1);break;
  case 'next':move(1);break;
  case 'edit':if(state.draft?.edit)go('question');else begin(false,true);break;
  case 'toggle':updateTasks(id);break;
  case 'reset':openModal('Сбросить демо?','Ответы, план и история выполнения будут удалены из этого браузера.',btn('Сбросить','confirmReset')+btn('Отмена','close',true));break;
  case 'confirmReset':state=initial();filter="all";selected=0;example=0;save();go('home');break
 }
}
function setMenu(open){links.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open))}
function render(keep=false){
 const [route,id]=page().split('/');
 if(modal.open)modal.close();setMenu(false);
 const pages={home,how:home,example:samplePanel,account,about,plan,report,received:state.report!==null?received:report,question:state.draft?question:plan,task:()=>detail(id)};
 const view=Object.hasOwn(pages,route)?pages[route]:home;
 app.innerHTML=view();
 const active=['task','question'].includes(route)?'plan':['report','received'].includes(route)?'report':route;
 document.querySelectorAll('header a:not(.brand)').forEach(a=>{
 const current=a.hash==='#'+active;a.classList.toggle('active',current);
 if(current)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')
 });
 document.title=(app.querySelector('h1')?.textContent||'Помощь после мошенничества')+' · Берег × Мошеловка';
 if(!keep){
  clearTimeout(timer);toast.textContent='';
  window.scrollTo(0,0);app.focus({preventScroll:true});
  if(route==='how'){app.querySelector('.how h2').focus({preventScroll:true});app.querySelector('.walkthrough').scrollIntoView()}
 }
}
window.addEventListener('hashchange',()=>{if(page()==='plan')filter='all';render()});
document.addEventListener('change',e=>{if(e.target.name==='choice')choose(e.target)});
document.addEventListener('click',e=>{
 if(e.target.closest('#menu')){setMenu(!links.classList.contains('open'));return}
 setMenu(false);
 const control=e.target.closest('[data-do]');
 if(control){if(control.closest('#toast')&&!state.plan){toast.textContent='';return}run(control.dataset.do);return}
 const a=e.target.closest('a[href^="#"]');
 if(a){if(modal.open)modal.close();if(a.hash===location.hash){e.preventDefault();render()}}
 if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
render();

