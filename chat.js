(()=>{const d=document;const isZh=()=>d.documentElement.lang==='zh';const t=(en,zh)=>isZh()?zh:en;
const root=d.createElement('div');root.className='edmore-chat';root.innerHTML=`
<button class="edmore-chat-launch" id="openChat" type="button" aria-controls="chatPopup" aria-expanded="false"><span aria-hidden="true">✉</span> <span id="chatLaunchLabel">Chat with Edmore</span></button>
<section class="chat-popup" id="chatPopup" aria-labelledby="chatTitle" aria-label="Edmore consultation assistant" hidden>
 <div class="chat-header"><div><strong id="chatTitle">Edmore Assistant</strong><small id="chatSubtitle">Course &amp; admissions questions</small></div><button id="closeChat" type="button" aria-label="Close chat">&times;</button></div>
 <div class="chat-body" id="chatBody" role="log" aria-live="polite">
 <div class="assistant-msg" id="chatWelcome"></div>
 <div class="assistant-msg"><span id="chatWechat">Scan to connect with Edmore on WeChat.</span><img src="wechat_qr.png" alt="Edmore Academy WeChat QR code" class="chat-qr"></div>
 <div class="chat-suggestions" id="chatSuggestions"></div>
 </div>
 <form class="chat-input" id="chatForm"><input type="text" id="userInput" autocomplete="off" maxlength="300" aria-label="Ask a question"><button id="sendBtn" type="submit">Send</button></form>
 <p class="chat-privacy" id="chatPrivacy">Automated FAQ. Please don't enter private student or payment information.</p>
</section>`;d.body.append(root);
const q=id=>d.getElementById(id),panel=q('chatPopup'),launcher=q('openChat'),body=q('chatBody'),input=q('userInput');
function link(label,url){const a=d.createElement('a');a.textContent=label;a.href=url;return a}
function line(el){el.append(d.createElement('br'))}
function add(el,...items){items.forEach(x=>{if(typeof x==='string')el.append(d.createTextNode(x));else el.append(x)})}
function welcome(){const el=q('chatWelcome');el.replaceChildren();add(el,'您好！欢迎咨询 Edmore Academy。');line(el);line(el);add(el,t('Welcome to Edmore Academy! We’re here to help with courses, counseling and admissions.','我们为家长提供课程、学习辅导及升学咨询。'));line(el);line(el);add(el,t('Reach our team directly:','直接联系我们：'));line(el);add(el,link('edmore.usoffice@gmail.com','mailto:edmore.usoffice@gmail.com'));line(el);add(el,link('+1 (626) 503-8082','tel:+16265038082'))}
const topics=[['courses','What courses do you offer?','有哪些课程？'],['register','How can I register?','如何报名？'],['location','Where are you located?','校区在哪里？'],['payment','How do I pay?','如何付款？']];
function setLang(){q('chatLaunchLabel').textContent=t('Chat with Edmore','在线咨询');q('chatTitle').textContent=t('Edmore Assistant','Edmore 咨询助手');q('chatSubtitle').textContent=t('Course & admissions questions','课程与升学咨询');q('chatWechat').textContent=t('Scan to connect with Edmore on WeChat.','扫码添加 Edmore 微信咨询。');q('sendBtn').textContent=t('Send','发送');input.placeholder=t('Type your message…','输入您的问题…');q('chatPrivacy').textContent=t('Automated FAQ. Do not enter private student or payment information.','自动问答。请勿输入学生隐私或付款信息。');welcome();const el=q('chatSuggestions');el.replaceChildren();topics.forEach(([key,en,zh])=>{const b=d.createElement('button');b.type='button';b.textContent=t(en,zh);b.addEventListener('click',()=>send(b.textContent,key));el.append(b)})}
function message(text,user){const el=d.createElement('div');el.className=user?'user-msg':'assistant-msg';if(text)el.textContent=text;body.append(el);body.scrollTop=body.scrollHeight;return el}
function detect(raw){const s=raw.toLowerCase();if(/register|enroll|sign\s?up|book|报名|注册|预约/.test(s))return'register';if(/pay|tuition|price|cost|fee|invoice|zelle|付[款费]|学费|价格|账单/.test(s))return'payment';if(/location|located|address|where|校区|地址|哪里/.test(s))return'location';if(/course|class|offer|math|writing|sat|ise[e]?|ap |课程|数学|写作|辅导|考试/.test(s))return'courses';if(/college|admission|application|counsel|申请|升学|大学/.test(s))return'admissions';return'contact'}
function send(raw,key){const s=raw.trim().slice(0,300);if(!s)return;message(s,true);const el=message('',false);switch(key||detect(s)){
case'courses':add(el,t('Explore writing, math, science, AP courses, standardized tests and academic counseling by grade and subject. ','按年级和学科探索写作、数学、科学、AP、标化考试与学业辅导。'),link(t('View our courses','浏览课程'),'courses.html'));break;
case'register':add(el,t('Choose a course and request a class. Edmore will confirm the schedule and tuition with you privately. ','选择课程并提交报名意向。Edmore 将私下确认上课时间与学费。'),link(t('Browse available programs','浏览课程'),'courses.html'),'. ',link(t('Find a private tutor','申请一对一家教'),'signup.html'));break;
case'location':add(el,'Edmore Academy');line(el);line(el);add(el,'155 North Riverview Drive, Anaheim, CA 92808');line(el);line(el);add(el,'572 N Diamond Bar Blvd, Diamond Bar, CA 91765');line(el);line(el);add(el,link(t('Contact us','联系我们'),'contact.html'));break;
case'payment':add(el,t('No payment details are collected in this chat or on the website. After confirming the course, Edmore will privately send an invoice and payment instructions. ','网站及聊天窗口不会收集任何付款信息。课程确认后，Edmore 将私下提供账单与付款说明。'),link(t('Request a class','申请课程'),'courses.html'));break;
case'admissions':add(el,t('We offer college application and transfer counseling. Tell us about your goals and we can discuss next steps. ','我们提供大学申请及转学规划咨询。欢迎联系我们讨论下一步。'),link(t('Admissions advising','升学咨询'),'admissions.html'));break;
default:add(el,t('Please contact our team directly. We’ll help you with the next step. ','请直接联系顾问，我们将为您提供进一步帮助。'),link(t('Request a consultation','预约咨询'),'contact.html'));line(el);add(el,link('edmore.usoffice@gmail.com','mailto:edmore.usoffice@gmail.com'));line(el);add(el,link('+1 (626) 503-8082','tel:+16265038082'));}
body.scrollTop=body.scrollHeight}
function show(open,focus){panel.hidden=!open;launcher.setAttribute('aria-expanded',String(open));if(open){if(focus)input.focus();try{sessionStorage.setItem('edmore-chat-seen','1')}catch(e){}}else if(focus)launcher.focus()}
launcher.addEventListener('click',()=>show(panel.hidden,true));q('closeChat').addEventListener('click',()=>show(false,true));panel.addEventListener('keydown',e=>{if(e.key==='Escape')show(false,true)});q('chatForm').addEventListener('submit',e=>{e.preventDefault();send(input.value);input.value='';input.focus()});q('language')?.addEventListener('click',setLang);
setLang();let seen=false;try{seen=sessionStorage.getItem('edmore-chat-seen')==='1'}catch(e){}
if(!seen&&(/^\/$|\/index\.html$/.test(location.pathname))&&matchMedia('(min-width: 900px)').matches){show(true,false)}
})();
