const courses=[
['elementary','writing','Grades 3–5','Creative Writing Level 1','创意写作一级','Build sentence fluency, develop story ideas and express yourself.','学习流畅句式、构思故事与自我表达。'],
['middle','writing','Grades 6–8','Writing Level 2 – Structure & Clarity','写作二级：结构与清晰表达','Build stronger paragraphs, transitions and descriptive writing.','加强段落组织、过渡与描写能力。','Writing Level 2'],
['high','writing','Grades 9–12','Advanced Essay Writing','高级论文写作','Develop analytical and argumentative writing for AP and college preparation.','练习 AP 及大学预备所需的分析和议论文写作。'],
['elementary','math','Grades 3–5','Math Fundamentals','数学基础','Build fluency with numbers, fractions and problem solving.','巩固数字、分数及问题求解能力。'],
['middle','math','Grades 6–8','Pre-Algebra','初等代数','Build a bridge from arithmetic to algebraic reasoning.','从算术过渡到代数思维。'],
['high','math','Grades 9–10','Geometry & Algebra 1','几何与代数一','Explore proofs, graphing and algebraic reasoning.','探索几何证明、图像与代数推理。'],
['high','math','Grades 11–12','AP Calculus AB','AP 微积分 AB','Study limits, derivatives, integrals and applications.','学习极限、导数、积分及应用。'],
['middle','science','Grades 6–8','General Science','综合科学','Discover earth, life and physical sciences.','探索地球、生命与物理科学。'],
['high','science','Grades 11–12','AP Biology','AP 生物','Practice lab analysis and scientific data interpretation.','练习实验分析及科学数据解读。'],
['high','science','Grades 10–12','Physics Fundamentals','物理基础','Understand motion, forces and energy.','理解运动、力与能量。'],
['high','test','Grades 10–12','SAT English & Reading','SAT 英语与阅读','Improve reading comprehension and grammar through timed practice.','通过限时练习提高阅读理解及语法水平。'],
['high','test','Grades 10–12','SAT Math Mastery','SAT 数学','Strengthen strategy, pacing and accuracy.','提高解题策略、速度与准确性。'],
['college','test','College Prep','TOEFL / IELTS Preparation','TOEFL / IELTS 考试准备','Develop listening, reading and speaking skills.','加强听力、阅读与口语能力。'],
['high','counseling','Grades 9–12','Academic Planning & Counseling','学业规划与咨询','Set academic goals and create an effective study plan.','设定学业目标并建立有效学习计划。'],
['college','counseling','College Prep','College Admissions Advising','大学申请指导','Get guidance on essays, résumés and school selection.','提供申请文书、简历及选校指导。']
];
const q=s=>document.querySelector(s), qa=s=>Array.from(document.querySelectorAll(s));let zh=false, expanded=false, page=0;
const t=(en,cn)=>zh?cn:en;
function make(tag,cls,content){const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=content;return e}
const trans={writing:'英文写作',math:'数学',science:'科学',test:'考试准备',counseling:'升学规划'};
function renderCourses(){
 if(!q("#course-list"))return;
 const grade=q('#grade').value,subject=q('#subject').value;
 const found=courses.filter(x=>(grade==='all'||x[0]===grade)&&(subject==='all'||x[1]===subject));
 const selected=expanded?found:found.slice(0,6);const list=q('#course-list');list.replaceChildren();
 selected.forEach(x=>{const c=make('article','course');c.append(make('span','course-meta',t(x[2],x[2].replace('Grades ','')+(x[2].startsWith('Grades')?' 年级':'').replace('College Prep','大学预备')).replace('College Prep',zh?'大学预备':'College Prep')+' · '+t({writing:'Writing',math:'Math',science:'Science',test:'Test prep',counseling:'Counseling'}[x[1]],trans[x[1]])),make('h4','',t(x[3],x[4])),make('p','',t(x[5],x[6])));const a=make('a','',t('Request this class','申请此课程'));a.href='PayPage.html?course='+encodeURIComponent(x[7]||x[3]);c.append(a);list.append(c)});
 if(!selected.length)list.append(make('p','empty',t('No matching courses. Try another grade or subject.','没有符合条件的课程，请尝试其他年级或学科。')));
 const more=q('#more');more.hidden=found.length<=6;more.textContent=expanded?t('Show fewer courses','收起课程'):t('View all '+found.length+' courses','查看全部 '+found.length+' 门课程');
 qa('.stage').forEach(e=>{e.classList.toggle('selected',e.dataset.gh===grade);e.setAttribute('aria-pressed',String(e.dataset.gh===grade))})
}
q('#grade')?.addEventListener('change',()=>{expanded=false;renderCourses()});q('#subject')?.addEventListener('change',()=>{expanded=false;renderCourses()});q('#more')?.addEventListener('click',()=>{expanded=!expanded;renderCourses()});
qa('.stage').forEach(e=>e.addEventListener('click',()=>{q('#grade').value=e.dataset.gh;q('#subject').value='all';expanded=true;renderCourses();q('#catalog').scrollIntoView({block:'start'})}));
const aliases={'University of California, Los Angeles':'ucla','University of California, Berkeley':'ucb berkeley','University of California, San Diego':'ucsd','University of California, Irvine':'uci','University of California, Santa Barbara':'ucsb','University of California, Davis':'ucd','Massachusetts Institute of Technology':'mit','New York University':'nyu','California Institute of Technology':'caltech'};
const states={"加利福尼亚州":"California","马萨诸塞州":"Massachusetts","新泽西州":"New Jersey","马里兰州":"Maryland","纽约州":"New York","康涅狄格州":"Connecticut","伊利诺伊州":"Illinois","北卡罗来纳州":"North Carolina","宾夕法尼亚州":"Pennsylvania","新罕布什尔州":"New Hampshire","罗德岛州":"Rhode Island","田纳西州":"Tennessee","密苏里州":"Missouri","得克萨斯州":"Texas","印第安纳州":"Indiana","佐治亚州":"Georgia","佛罗里达州":"Florida","弗吉尼亚州":"Virginia","华盛顿州":"Washington","密歇根州":"Michigan","俄亥俄州":"Ohio","威斯康星州":"Wisconsin","路易斯安那州":"Louisiana","华盛顿特区":"Washington, D.C."};
function renderUni(){if(!q("#uni-body"))return;const query=q('#school-search').value.trim().toLowerCase();let data=window.universities.filter(x=>(q('#region').value!=='ca'||x.state_cn==='加利福尼亚州')&&[x.name_en,x.name_cn,x.state_cn,aliases[x.name_en]||'',states[x.state_cn]||''].join(' ').toLowerCase().includes(query));const max=Math.max(0,Math.ceil(data.length/6)-1);page=Math.min(page,max);const body=q('#uni-body');body.replaceChildren();data.slice(page*6,page*6+6).forEach(x=>{const tr=make('tr');const name=make('td');name.append(make('span','',t(x.name_en,x.name_cn)),make('span','school-zh',t(x.name_cn,x.name_en)));const state=make('td','',t(states[x.state_cn]||x.state_cn,x.state_cn));const tuition=make('td','','\$'+x.tuition.toLocaleString('en-US'));const pct=make('td','',x.intl_pct.toFixed(1)+'%');tr.append(name,state,tuition,pct);body.append(tr)});if(!data.length){const tr=make('tr');const td=make('td','',t('No universities found.','没有找到符合条件的大学。'));td.colSpan=4;tr.append(td);body.append(tr)}
q('#uni-count').textContent=data.length?t('Showing '+(page*6+1)+'–'+Math.min((page+1)*6,data.length)+' of '+data.length+' universities','显示 '+(page*6+1)+'–'+Math.min((page+1)*6,data.length)+' / '+data.length+' 所大学'):t('0 universities','0 所大学');q('#prev').disabled=page===0;q('#next').disabled=page>=max;
}
['#school-search','#region'].forEach(id=>q(id)?.addEventListener(id==='#school-search'?'input':'change',()=>{page=0;renderUni()}));q('#prev')?.addEventListener('click',()=>{page--;renderUni()});q('#next')?.addEventListener('click',()=>{page++;renderUni()});q('#reset-uni')?.addEventListener('click',()=>{q('#region').value='all';q('#school-search').value='';page=0;renderUni()});
qa('[data-zh]').forEach(e=>e.dataset.en=e.innerHTML);qa('[data-ph-zh]').forEach(e=>e.dataset.phEn=e.placeholder);
function applyLanguage(){document.documentElement.lang=zh?'zh':'en';qa('[data-zh]').forEach(e=>e.innerHTML=zh?e.dataset.zh:e.dataset.en);qa('[data-ph-zh]').forEach(e=>e.placeholder=zh?e.dataset.phZh:e.dataset.phEn);q('#language').textContent=zh?'English':'中文';renderCourses();renderUni()}
q('#language').addEventListener('click',()=>{zh=!zh;try{localStorage.setItem('edmore-lang',zh?'zh':'en')}catch(e){}applyLanguage()});
q('.menu-toggle').addEventListener('click',e=>{const open=q('#nav').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',String(open))});qa('#nav a').forEach(e=>e.addEventListener('click',()=>{q('#nav').classList.remove('open');q('.menu-toggle').setAttribute('aria-expanded','false');qa('#nav a').forEach(v=>v.classList.toggle('active',v===e))}));
q('#contact-form')?.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget);const subject='Edmore Academy inquiry: '+f.get('interest');const body='Name: '+f.get('name')+'\nEmail: '+f.get('email')+'\nInterest: '+f.get('interest')+'\n\n'+f.get('message');window.location.href='mailto:edmore.usoffice@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)});
const params=new URLSearchParams(location.search);if(q('#subject')&&params.has('subject')&&Array.from(q('#subject').options).some(o=>o.value===params.get('subject')))q('#subject').value=params.get('subject');if(q('#school-search')&&params.has('q'))q('#school-search').value=params.get('q');if(location.pathname.endsWith('courses.html'))expanded=true;try{zh=localStorage.getItem('edmore-lang')==='zh'}catch(e){}applyLanguage();

const enrollment=q('#enroll-course');
if(enrollment){
 function populateEnrollment(){let old=enrollment.value||new URLSearchParams(location.search).get('course');enrollment.replaceChildren();courses.forEach(x=>{const o=make('option','',t(x[3],x[4]));o.value=x[7]||x[3];enrollment.append(o)});if(Array.from(enrollment.options).some(o=>o.value===old))enrollment.value=old;showEnrollment()}
 function showEnrollment(){const row=courses.find(x=>(x[7]||x[3])===enrollment.value);q('#enroll-title').textContent=row?t(row[3],row[4]):t('Choose your course','请选择课程')}
 enrollment.addEventListener('change',showEnrollment);q('#language').addEventListener('click',populateEnrollment);populateEnrollment();
}

const bookingForm=q('#booking-form')||q('#consult-form');
if(bookingForm?.id==='consult-form'){const interest=bookingForm.elements.namedItem('interest'),message=bookingForm.elements.namedItem('message');if(interest&&params.has('interest')&&Array.from(interest.options).some(o=>o.value===params.get('interest')))interest.value=params.get('interest');if(message&&params.has('project'))message.value=(zh?'感兴趣的项目方向：':'Interested in: ')+params.get('project').slice(0,150);}
if(bookingForm){let bookingId=crypto.randomUUID();
 bookingForm.addEventListener('submit',async e=>{
 e.preventDefault();const f=new FormData(bookingForm),res=q('#booking-result'),btn=bookingForm.querySelector('button[type="submit"]');btn.disabled=true;res.className='booking-status';res.textContent=t('Saving your request…','正在保存申请…');
 const body={id:bookingId,type:bookingForm.id==='booking-form'?'Course booking':'Consultation',name:f.get('name'),email:f.get('email'),course:f.get('interest'),phone:f.get('phone')||'',grade:f.get('grade')||'',format:f.get('format')||'',schedule:f.get('schedule')||'',notes:f.get('message')||'',consent:f.get('consent')==='on',website:f.get('website')||''};
 try{const reply=await fetch('https://edmore-academy-redesign.teachingedmore.chatgpt.site/api/bookings',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});const data=await reply.json();if(!reply.ok||!data.ok)throw Error(data.error||'Submission failed.');res.className='booking-status success';res.replaceChildren(make('strong','',t('Request received','申请已收到')),make('span','',t('Reference: ','申请编号：')+data.id),make('p','',t('Edmore will contact you to confirm availability and send private invoice instructions. No payment has been collected.','Edmore 将与您联系确认课程安排，并私下发送账单及付款说明。本次未收取任何费用。')));bookingForm.querySelectorAll('input,select,textarea,button').forEach(el=>el.disabled=true);res.scrollIntoView({block:'nearest'});}
 catch(err){res.className='booking-status error';res.textContent=t('We could not save your request. Please retry or contact Edmore at (626) 503-8082.','未能保存您的申请，请重试或联系 (626) 503-8082。');btn.disabled=false;}
 });
}
