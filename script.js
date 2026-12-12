const $=(s,p=document)=>p.querySelector(s);const $$=(s,p=document)=>[...p.querySelectorAll(s)];
const nav=$('.links');$('.burger')?.addEventListener('click',()=>{nav.classList.toggle('open');document.body.classList.toggle('menu-open',nav.classList.contains('open'))});
$$('.links a').forEach(a=>a.addEventListener('click',()=>{nav?.classList.remove('open');document.body.classList.remove('menu-open')}));
$$('.links a').forEach(a=>{const href=a.getAttribute('href');const path=location.pathname.split('/').pop()||'index.html';if(path===href) a.classList.add('active')});
const reveals=$$('.reveal');if('IntersectionObserver' in window){const io=new IntersectionObserver((entries)=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}})},{threshold:.12});reveals.forEach(el=>io.observe(el))}else{reveals.forEach(el=>el.classList.add('visible'))}
$$('.project-tab').forEach(btn=>btn.addEventListener('click',()=>{const src=btn.dataset.src;$$('.project-tab').forEach(b=>b.classList.remove('active'));btn.classList.add('active');const frame=$('#projectFrame'),addr=$('#browserAddress'),open=$('#openExample'),title=$('#projectTitle'),desc=$('#projectDesc');if(frame) frame.src=src;if(addr){const slug=src.split('/')[1]||'project';addr.textContent='preview.example.org/'+slug}if(open) open.href=src;if(title) title.textContent=btn.dataset.title;if(desc) desc.textContent=btn.dataset.desc;}));
const skillData={
frontend:['Верстка страниц и интерфейсов: адаптив, сетка, формы, состояния, анимации, маски телефона, работа с готовым макетом и правки чужой верстки.','HTML, CSS, JavaScript, Vite, React, адаптив, формы, валидация, анимации, UI-состояния'],
backend:['Серверная часть для форм, ботов и интеграций: обработчики, API, конфиги, токены, логирование, хранение данных и связь с внешними сервисами.','Node.js, Python, aiohttp, FastAPI/Flask, REST API, Webhook, Polling, .env, config.json, логирование'],
bots:['Telegram- и MAX-боты под рабочие процессы: заявки, файлы, уведомления, админские меню, автопостинг, роли, права и сценарии пользователя.','Telegram Bot API, aiogram 3.x, Telethon, MAX API, userbot, меню, роли, расписания, файлы, уведомления'],
db:['Хранение данных для ботов и сервисов: пользователи, заявки, каналы, настройки, состояния, логи и переход от JSON к нормальной базе.','PostgreSQL, SQLite, SQLAlchemy, asyncpg, JSON storage, миграция данных, индексы, связи'],
devops:['Запуск и окружение: локальная разработка, контейнеры, сервер, переменные окружения, прокси-туннели и перезапуск процессов.','Docker, Docker Compose, VPS, PM2, Windows/PowerShell, PyCharm, VS Code, cloudflared, ngrok, mkcert'],
integrations:['Связка сайта, формы, бота и backend: отправка заявок в Telegram/MAX, файлы, уведомления, UTM, таблицы и внутренние рабочие чаты.','формы заявок, Telegram/MAX, WebAppInfo, InlineKeyboardButton, файлы, UTM, уведомления, админ-чаты'],
legal:['Базовые элементы для публичного сайта: чекбоксы согласия, ссылка на политику, cookie-баннер и короткая форма заявки.','152-ФЗ, политика конфиденциальности, персональные данные, cookie-баннер, согласие, обязательные чекбоксы']
};
function renderSkill(key){const el=$('.skill-detail');const btn=$('.skill-btn[data-skill="'+key+'"]');if(!el||!btn||!skillData[key])return;el.innerHTML=`<h3>${btn.textContent}</h3><p>${skillData[key][0]}</p><div class="tagline">${skillData[key][1].split(', ').map(x=>`<span class="tag">${x}</span>`).join('')}</div>`}
$$('.skill-btn').forEach(btn=>btn.addEventListener('click',()=>{$$('.skill-btn').forEach(b=>b.classList.remove('active'));btn.classList.add('active');renderSkill(btn.dataset.skill)}));renderSkill($('.skill-btn.active')?.dataset.skill||'frontend');
const contactField=$('#contactField');const placeholders={telegram:'Ваш @username в Telegram',phone:'+7 (___) ___-__-__',max:'Ваш ID, ссылка или имя в MAX'};$$('input[name="contact_type"]').forEach(r=>r.addEventListener('change',()=>{if(contactField) contactField.placeholder=placeholders[r.value]||'Контакт для связи'}));
const form=$('.form');form?.addEventListener('submit',e=>{e.preventDefault();const result=$('.form-result');if(result){const data=new FormData(form);
const types={site:'Сайт',bot:'Бот',fix:'Доработка',automation:'Автоматизация'};
const draft=document.createElement('textarea');
draft.className='textarea';
draft.readOnly=true;
draft.rows=6;
draft.setAttribute('aria-label','Текст заявки');
draft.value=[data.get('name'),data.get('contact_type')+' — '+data.get('contact'),types[data.get('type')],data.get('message')].join('\n');
result.replaceChildren('Скопируйте текст и отправьте его в мессенджере. Заявка ещё не отправлена.',draft);
draft.select();
result.classList.add('ok')}});
const cookie=$('#cookieBanner');const accept=$('#acceptCookie');if(cookie&&localStorage.getItem('cookie-ok')==='1')cookie.classList.add('hidden');accept?.addEventListener('click',()=>{localStorage.setItem('cookie-ok','1');cookie?.classList.add('hidden')});
