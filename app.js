const $=id=>document.getElementById(id),esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),words=x=>(x||'').match(/[\p{L}\d]+(?:[-–][\p{L}\d]+)*/gu)?.length||0
const key='cw-1946-v1',url='https://script.google.com/macros/s/AKfycbwCiBKHT29rSkBipx2qBvrV3fRWF4Zk5xPfFduM9Hzuu8lk8lx-LFFwU_nZ2RFxTfSy/exec'
let s={pins:{},logs:[],boards:[[],[],[]],done:[],id:crypto.randomUUID()},page=0,q=0,selected=-1,timer,busy=false
try{s=JSON.parse(localStorage.getItem(key))||s}catch{}
function say(x){$('toast').textContent=x;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',3500)}
function save(change=true){
 if(change&&s.sent){s.id=crypto.randomUUID();delete s.sent}
 try{localStorage.setItem(key,JSON.stringify(s))}catch{say('Не удалось сохранить черновик. Скачайте копию.')}
 $('progress').textContent=(s.sent?'Сдано':'Сдать')+' · '+checks().filter(Boolean).length+'/5'
}
function complete(i,j){let k='a'+i+j;return !!s.pins[k]?.length&&words(s[k])>=10}
function checks(){return [!!s.timeline,...qs.map((list,i)=>s.done[i]&&list.every((_,j)=>complete(i,j))),essays.every((_,j)=>words(s['e'+j])>=100)&&[0,1,2].every(j=>words(s['b'+j])>=4)]}
function go(n,j=0){
 if(busy)return
 page=n;q=j;selected=-1
 $('nav').innerHTML=titles.slice(1,6).map((x,i)=>'<button class="'+(page===i+1?'active':'')+'" onclick="go('+(i+1)+')">'+x+'</button>').join('')
 $('main').innerHTML=n===0?home():n===1?timeline():n===5?analysisPage():n===6?review():reader(n-2)
 if(n>=2&&n<=4){showGame(n-2);question(n-2);search(n-2)}
 save(false);scrollTo(0,0)
}
const btn=(t,action,cl='cta')=>`<button class="${cl}" onclick="${action}">${t}</button>`
const next=(n,t=titles[n])=>btn(t+' &nbsp; →','go('+n+')')
function home(){return `<section class="hero"><div class="tag">1945 — 1948 &nbsp; / &nbsp; Практикум</div><h1>Начало<br>холодной<br><span>войны</span></h1><p>Когда союзники стали противниками? Изучите три речи и предложите свою дату перелома.</p>${next(1,'Начать расследование')}</section>
<div class="wrap"><div class="line"><h2>Три выступления</h2><span class="tag">Архив документов</span></div><div class="grid">${names.map((x,i)=>`<button class="card" onclick="go(${i+2})"><span class="poster" style="--pos:${i*50}%"></span><span class="num">0${i+1} / ${dates[i]}</span><section><strong>↗</strong><small>${['Уинстон Черчилль','Гарри Трумэн','Джордж Маршалл'][i]}</small><h3>${x}</h3>${['Где опустился «занавес»?','За что голосует Конгресс?','Куда исчез хлеб?'][i]}</section></button>`).join('')}</div>
<br><div class="paper"><div class="tag">Как работать</div><p>Пройдите хронологию, соберите три схемы и подкрепите каждый из десяти ответов фрагментом речи. В финале вас ждут три коротких эссе. К разделам можно возвращаться в любом порядке.</p><p class="sub">Пишите самостоятельно. Черновик хранится в этом браузере. При сдаче преподаватель получит ответы, выбранные цитаты, число попыток в схемах, поля и объём вставок или переносов текста. Буфер вне полей ответа не читается. Вставки не влияют на оценку автоматически. На общем устройстве после сдачи очистите черновик.</p>${btn('Моя работа','go(6)','dark')}</div><small>Иллюстрации созданы для практикума • Нумерация фрагментов учебная</small></div>`}
function timeline(){return `<div class="wrap narrow"><div class="tag">До Фултона и после</div><h2>В какой момент дал трещину союз?</h2><p>Переключайте даты. Проследите, как меняется круг людей, которым адресованы заявления. Затем выберите первый рубеж для своего исследования. Его можно изменить.</p><div id="time"></div>${timeMarkup(s.timeline-1>=0?s.timeline-1:0)}<details><summary>Документы для сверки</summary><a href="https://history.state.gov/milestones/1937-1945/potsdam-conf" target="_blank">Потсдам</a> · <a href="https://history.state.gov/historicaldocuments/frus1946v06/d475" target="_blank">Телеграмма Кеннана</a> · <a href="https://historyrussia.org/sobytiya/fultonskaya-rech-uinstona-cherchillya-1946-goda.html" target="_blank">Отклик Сталина</a> · <a href="https://www.archives.gov/milestone-documents/marshall-plan" target="_blank">Закон 1948 года</a></details>${next(2,'К речи Черчилля')}</div>`}
function timeMarkup(i){let a=historyData[i];return `<section id="timepanel"><div class="actions">${historyData.map((v,j)=>btn(['02.45','07.45','08.45','02.46','05.03.46','Ответ СССР','03.47','06.47','04.48'][j],'timeStep('+j+')',i===j?'active':'ghost')).join('')}</div><div class="chrono"><span class="date">${a[0]}</span><h3>${a[1]}</h3><p>${a[2]}</p><div class="line">${btn(s.timeline===i+1?'✓ Мой рубеж':'Выбрать этот рубеж','timeStep('+i+',true)','ghost')}${btn(i===8?'К началу ↺':'Дальше →','timeStep('+(i+1)%9+')')}</div></div></section>`}
function timeStep(i,pick){if(pick){s.timeline=i+1;save();say('Рубеж сохранён для обсуждения')}$('timepanel').outerHTML=timeMarkup(i)}
function reader(i){return `<div class="strip"><b>0${i+1} / ${dates[i]}</b>${btn('К схеме ↓',"$('game').scrollIntoView()",'ghost')}${next(i+3)}</div><div class="wrap"><h2>${names[i]}</h2><p>${intro[i]}</p><div class="split"><section class="paper reader"><div class="line"><h3>Текст выступления</h3>${btn('Крупнее / мельче',"$('doc').style.fontSize=$('doc').style.fontSize==='24px'?'18px':'24px'",'tiny')}</div><details><summary>Об издании и переводе</summary>${pubs[i]} В тексте исправлены отдельные опечатки.</details><input id="find" type="search" aria-label="Поиск по речи" placeholder="Найти слово или его часть…" oninput="search(${i})"><div class="sub" id="count"></div><div class="doc" id="doc"></div></section><section><div class="paper" id="task"></div><div class="paper" id="game"></div><div class="line">${btn('← Предыдущий раздел','go('+(i+1)+')','ghost')}${next(i+3)}</div></section></div></div>`}
function search(i){
 let term=$('find').value.trim(),n=0
 $('doc').innerHTML=speeches[i].map((v,j)=>{
 let k=v.toLowerCase().indexOf(term.toLowerCase());if(k<0)return '';n++
 return `<div class="para" id="p${j}"><small>§ ${j+1}</small> ${btn('+ К ответу','pin('+i+','+j+')','tiny')}<p>${term?esc(v.slice(0,k))+'<mark>'+esc(v.slice(k,k+term.length))+'</mark>'+esc(v.slice(k+term.length)):esc(v)}</p></div>`}).join('')||'Попробуйте другую форму слова.'
 $('count').textContent='Фрагментов: '+n+' из '+speeches[i].length+' · Прикрепить к вопросу № '+(q+1);$('doc').scrollTop=0
}
function pin(i,j,remove=false){let a=s.pins['a'+i+q]??=[]
 if(remove)a.splice(a.indexOf(j),1)
 else if(!a.includes(j)){if(a.length===3)return say('Уже выбраны три фрагмента');a.push(j);say('§ '+(j+1)+' прикреплён к ответу № '+(q+1))}
 save();question(i)
}
function field(k,label,min=0){return `<label for="${k}">${label}</label><textarea id="${k}" maxlength="5000" oninput="edit(this,${min})" placeholder="Сформулируйте своими словами…">${esc(s[k])}</textarea><div class="sub" id="n${k}">Слов: ${words(s[k])} / минимум ${min}</div>`}
function edit(el,min){s[el.id]=el.value;if(el.id.startsWith('a')&&$('task')){let b=$('task').querySelector?.('.actions .active');if(b)b.textContent=(q+1)+(complete(page-2,q)?' ✓':'')};if(min)$('n'+el.id).textContent='Слов: '+words(el.value)+' / минимум '+min;save()}
function question(i){
 let k='a'+i+q
 $('task').innerHTML=`<span class="tag">Разбор документа</span><div class="actions">${qs[i].map((_,j)=>btn((j+1)+(complete(i,j)?' ✓':''),'switchQ('+i+','+j+')',q===j?'active':'ghost')).join('')}</div><h3>${qs[i][q]}</h3><p class="sub">Выберите в речи от одного до трёх фрагментов кнопкой «+ К ответу». Объясните, как они подтверждают вашу мысль.</p>${(s.pins[k]||[]).map(j=>`<blockquote>§ ${j+1} ${btn('Убрать','pin('+i+','+j+',true)','tiny')}<br>${esc(speeches[i][j])}</blockquote>`).join('')}${field(k,'Ваше объяснение',10)}<div class="actions">${q+1<qs[i].length?btn('Следующий вопрос →','switchQ('+i+','+(q+1)+')'):btn('Собрать схему ↓',"$('game').scrollIntoView()")}${btn('К тексту ↑',"$('find').scrollIntoView()",'ghost')}</div>`
 if($('count').textContent)$('count').textContent=$('count').textContent.split('№')[0]+'№ '+(q+1)
}
function switchQ(i,j){q=j;question(i);if(innerWidth<761)$('task').scrollIntoView()}
function showGame(i,msg=''){
 let [t,slots,cards,hint]=games[i],a=s.boards[i]
 $('game').innerHTML=`<div class="tag">Соберите схему</div><h3>${t}</h3><p class="sub">Перетащите фрагмент на строку или нажмите сначала на карточку, затем на место. Нажатие на занятую строку вернёт карточку. Формулировки даны в пересказе.</p>${[2,0,3,1].filter(j=>!a.includes(j)).map(j=>`<button draggable="true" ondragstart="selected=${j};event.dataTransfer.setData('text/plain','карточка')" onclick="selected=${j};showGame(${i})" class="choice ${selected===j?'sel':''}">⠿ &nbsp; ${cards[j]}</button>`).join('')}${slots.map((x,j)=>`<button class="slot" ondragover="event.preventDefault()" ondrop="event.preventDefault();place(${i},${j})" onclick="place(${i},${j})"><b>0${j+1}</b>${x}<br>${cards[a[j]]||'＋'}</button>`).join('')}${s.done[i]?'<div class="ok">✓ Схема собрана. '+hint+'</div>':btn('Проверить','checkGame('+i+')','dark')}${msg?'<p class="hint">'+msg+'</p>':''}`
}
function place(i,j){let a=s.boards[i];if(selected<0&&a[j]==null)return say('Сначала выберите фрагмент');a[j]=selected<0?null:selected;selected=-1;s.done[i]=false;save();showGame(i)}
function checkGame(i){let a=s.boards[i],bad=[0,1,2,3].filter(j=>a[j]!==j)
 if([0,1,2,3].some(j=>a[j]==null))return say('Заполните все четыре строки')
 s['try'+i]=(s['try'+i]||0)+1;s.done[i]=!bad.length;save();showGame(i,bad.length?'Пересмотрите строки '+bad.map(x=>x+1).join(', ')+'. '+games[i][3]:'')}
function analysisPage(){return `<div class="wrap narrow"><div class="tag">Итоговая работа</div><h2>Где проходит линия разлома?</h2><div class="hint">${s.timeline?'Ваш первоначальный рубеж — '+historyData[s.timeline-1][0]+'. Можно пересмотреть его в эссе.':'Сначала выберите рубеж в предыстории.'}</div><p>Напишите три ответа по 100 слов или больше. В каждом приведите конкретный пример и сделайте отсылку к документу по фамилии и номеру §. Используйте все три научные работы в совокупности. Ставьте в тексте ссылки [1], [2], [3].</p>
<details><summary>Открыть свои доказательства</summary>${qs.map((a,i)=>'<h3>'+titles[i+2]+'</h3>'+a.map((_,j)=>evidence(i,j)).join('')).join('')}</details>
<h3>Библиотека</h3><p>Здесь даны краткие учебные пересказы и вопросы к ним. Если работали только с пересказом, так и укажите. Ссылки на оригиналы нужны для углублённой проверки.</p>${books.map(([t,u,d],j)=>`<details><summary>[${j+1}] ${t}</summary><p>${d}</p><a target="_blank" href="${u}">Публикация ↗</a></details>`).join('')}
<div class="paper">${essays.map((t,j)=>field('e'+j,(j+1)+'. '+t,100)).join('')}</div>
<div class="paper"><h3>Как вы использовали исследования?</h3><p>Для каждой работы укажите, что вы читали (пересказ или оригинал), и назовите мысль, с которой согласны или спорите. Для другой статьи приведите полную ссылку.</p>${books.map((a,j)=>field('b'+j,'['+(j+1)+'] '+['Гэддис','Леффлер','Делонг и Айхенгрин'][j],4)).join('')}</div>${next(6,'Проверить работу')}</div>`}
function evidence(i,j){let k='a'+i+j;return '<p>'+esc(s[k])+'</p>'+(s.pins[k]||[]).map(n=>'<blockquote>§ '+(n+1)+' '+esc(speeches[i][n])+'</blockquote>').join('')}
function payload(){return [s.person||'',s.group||'',[s.timeline?historyData[s.timeline-1][0]:'Рубеж не выбран',...games.map((g,i)=>titles[i+2]+': '+(s.done[i]?'собрано':'не завершено')+', проверок '+(s['try'+i]||0))].join('\n'),...qs.map((a,i)=>a.map((t,j)=>{let k='a'+i+j;return t+'\n'+(s[k]||'')+'\n'+(s.pins[k]||[]).map(n=>'§ '+(n+1)+' '+speeches[i][n]).join('\n')}).join('\n\n')),...essays.map((t,j)=>t+'\n'+(s['e'+j]||'')),books.map((b,i)=>b[0]+' '+(s['b'+i]||'')).join('\n'),s.logs.join('\n')||'Нет зафиксированных событий']}
function review(){let ok=checks();return `<div class="wrap narrow"><div class="tag">Проверка перед отправкой</div><h2>Моя работа</h2><p>Черновик сохраняется на этом устройстве. Проверьте ответы и имя перед отправкой.</p>${ok.map((x,i)=>`<div class="line paper"><b>${x?'✓':'○'} ${titles[i+1]}</b><span>${i===0?s.timeline?historyData[s.timeline-1][0]:'Выберите рубеж':i===4?essays.filter((_,j)=>words(s['e'+j])>=100).length+'/3 эссе · '+books.filter((_,j)=>words(s['b'+j])>=4).length+'/3 разбора':qs[i-1].filter((_,j)=>complete(i-1,j)).length+'/'+qs[i-1].length+' с цитатой · схема '+(s.done[i-1]?'✓':'○')}</span>${btn('Открыть','go('+(i+1)+')','ghost')}</div>`).join('')}
<details><summary>Все ответы и отметки о вставках</summary>${payload().slice(2).map(x=>'<p style="white-space:pre-wrap">'+esc(x)+'</p>').join('')}</details>
<div class="paper"><label>Имя и фамилия<input id="person" value="${esc(s.person)}" maxlength="100" oninput="edit(this)"></label><label>Группа<input id="group" value="${esc(s.group)}" maxlength="45" oninput="edit(this)"></label><p class="sub">В закрытую таблицу преподавателя уйдут имя, группа, работа и отметки о вставках и переносах текста (поле и число символов). Прикреплённые через «+ К ответу» цитаты в них не входят. Оценку выставляет преподаватель.</p><div class="actions">${btn('Отправить работу','sendWork()')}${btn('Скачать копию','downloadWork()','ghost')}</div><div id="result" role="status">${s.sent?'✓ Работа принята. Код '+s.id:''}</div></div>${btn('Очистить черновик на этом устройстве','resetWork()','tiny')}</div>`}
function resetWork(){if(!busy&&confirm('Удалить локальные ответы? Отправленная работа останется в таблице.')){localStorage.removeItem(key);location.reload()}}
function downloadWork(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+payload().join('\n\n')],{type:'text/plain;charset=utf-8'}));a.download='Холодная война.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
async function sendWork(){
 if(s.sent)return say('Эта версия уже принята');if(busy)return
 let r=$('result')
 if(!checks().every(Boolean))return r.textContent='Завершите разделы с пустым кружком. Для каждого вопроса нужны цитата и объяснение от 10 слов.'
 if(!s.person?.trim()||!s.group?.trim())return r.textContent='Укажите имя, фамилию и группу.'
 busy=true;r.textContent='Ожидаем подтверждения от преподавательской таблицы…';$('person').disabled=$('group').disabled=true
 try{let res=await fetch(url,{method:'POST',body:JSON.stringify({id:s.id,data:payload()}),signal:AbortSignal.timeout(45000)})
 if((await res.text()).trim()!==s.id)throw Error()
 s.sent=true;save(false);r.className='ok';r.textContent='✓ Работа принята. Код '+s.id
 }catch{r.textContent='Подтверждение не получено. Скачайте копию и повторите отправку. Код работы сохранён.'}
 finally{busy=false;$('person').disabled=$('group').disabled=false}
}
for(let ev of ['paste','drop'])document.addEventListener(ev,e=>{if(e.target.tagName!=='TEXTAREA')return
 let k=e.target.id,j=+k[1],n=(e.clipboardData||e.dataTransfer)?.getData('text/plain').length||0
 if(n&&s.logs.length<300){s.logs.push((ev==='paste'?'Вставка':'Перенос')+' • '+(k[0]==='a'?titles[j+2]+' №'+(+k[2]+1):(k[0]==='b'?'Литература ':'Эссе ')+(j+1))+' • '+n+' зн.');save()}})
go(0)
