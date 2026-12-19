/*
 * DEMONSTRATION DATA ONLY. These are fictional sample counts for demonstrating
 * an outcome dashboard, NOT verified Edmore student admissions or testimonials.
 * Replace with verified aggregate counts before removing demo disclosures.
 * Both numerator and denominator are invented. Each school rate is admitted
 * sample Edmore applicants / sample Edmore applicants to that school. Aggregate
 * rate is application-weighted (not a unique-student admission probability).
 */
(() => {
const mount=document.querySelector('#admission-rate-explorer'); if(!mount)return;
const sample={
college:[
['Harvard University','哈佛大学','Massachusetts','MA',3,'H',12],
['Stanford University','斯坦福大学','California','CA',4,'S',13],
['MIT','麻省理工学院','Massachusetts','MA',2,'MIT',9],
['Yale University','耶鲁大学','Connecticut','CT',2,'Y',8],
['Princeton University','普林斯顿大学','New Jersey','NJ',2,'P',9],
['Columbia University','哥伦比亚大学','New York','NY',4,'C',11],
['Cornell University','康奈尔大学','New York','NY',5,'CU',12],
['University of Pennsylvania','宾夕法尼亚大学','Pennsylvania','PA',3,'P',8],
['UC Berkeley','加州大学伯克利分校','California','CA',16,'B',26],
['UCLA','加州大学洛杉矶分校','California','CA',18,'LA',30],
['USC','南加州大学','California','CA',12,'SC',22],
['UC San Diego','加州大学圣地亚哥分校','California','CA',21,'SD',29],
['UC Irvine','加州大学尔湾分校','California','CA',15,'I',22],
['UC Santa Barbara','加州大学圣塔芭芭拉分校','California','CA',11,'SB',18],
['NYU','纽约大学','New York','NY',7,'NY',12],
['Duke University','杜克大学','North Carolina','NC',3,'D',8],
['Northwestern University','西北大学','Illinois','IL',3,'NU',8],
['University of Michigan','密歇根大学','Michigan','MI',6,'M',10]
],
school:[
['Harvard-Westlake School','哈佛西湖学校','Los Angeles, CA','CA',8,'HW',15],
['Flintridge Preparatory School','弗林特里奇预备学校','La Cañada Flintridge, CA','CA',9,'FP',14],
['Polytechnic School','波利理工学校','Pasadena, CA','CA',7,'PS',12],
['The Webb Schools','韦伯中学','Claremont, CA','CA',6,'W',10],
['Westridge School','韦斯特里奇女校','Pasadena, CA','CA',4,'WS',7],
['Mayfield Senior School','梅菲尔德女校','Pasadena, CA','CA',5,'MS',8],
['The Thacher School','撒切尔学校','Ojai, CA','CA',2,'T',5],
['Cate School','凯特中学','Carpinteria, CA','CA',3,'C',5],
['Phillips Academy Andover','菲利普斯安多佛中学','Andover, MA','MA',3,'A',10],
['Phillips Exeter Academy','菲利普斯埃克塞特中学','Exeter, NH','NH',2,'E',7],
['Choate Rosemary Hall','乔特罗斯玛丽中学','Wallingford, CT','CT',3,'CR',8],
['The Lawrenceville School','劳伦斯维尔中学','Lawrenceville, NJ','NJ',2,'L',8],
['The Hotchkiss School','霍奇基斯中学','Lakeville, CT','CT',2,'H',6],
['Deerfield Academy','迪尔菲尔德学院','Deerfield, MA','MA',2,'DA',6]
]};
const tr=(en,zh)=>document.documentElement.lang==='zh'?zh:en;
const state={type:mount.dataset.default||'college',location:'all',query:'',sort:'featured',expanded:false};
const records=kind=>sample[kind].map(([name,cn,city,region,count,mark,applicants],i)=>({name,cn,city,region,count,mark,applicants,rate:count/applicants*100,i}));
const total=arr=>arr.reduce((n,s)=>n+s.count,0);
const applicantTotal=arr=>arr.reduce((n,s)=>n+s.applicants,0);
const percent=n=>n.toFixed(1)+'%';
const consultation=()=>state.type==='college'?'contact.html?interest=College%20admissions':'contact.html?interest=Other&project=Private%20high%20school%20admissions';
const name=s=>tr(s.name,s.cn+' · '+s.name);
function renderShell(){
 const isHome=mount.dataset.home==='true';
 mount.innerHTML=`<div class="wrap outcome-wrap">
 <div class="outcome-heading"><div><div class="outcome-eyebrow"><span class="outcome-demo-label">${tr('DEMO DATA · NOT VERIFIED','演示数据 · 非真实录取记录')}</span><span>${tr('EDMORE STUDENT ADMISSIONS','EDMORE 学生升学录取')}</span></div><h2>${tr('Edmore student admission rates','Edmore 学生录取率')}</h2><p>${tr('See how admission rates and offers for Edmore applicants will be reported by school. The figures below are illustrative, not historical results.','了解 Edmore 学员申请各校的录取率与录取人数展示方式。以下仅为演示数据，并非历史录取结果。')}</p></div><a class="button outcome-primary-cta" href="${consultation()}">${tr('Book an admissions consultation','预约升学咨询')}</a></div>
 <div class="outcome-dashboard">
 <div class="outcome-tabs" aria-label="${tr('Admissions category','录取类别')}"><button type="button" data-kind="college">${tr('College admissions','大学录取')}</button><button type="button" data-kind="school">${tr('Private high school admissions','私立高中录取')}</button></div>
 <div id="outcome-overview" class="outcome-overview"></div>
 <div class="outcome-data"><div class="outcome-controls"><label><span>${tr('Find a school','搜索学校')}</span><input id="outcome-search" type="search" placeholder="${tr('Search by school or location','搜索学校或地区')}" autocomplete="off"></label><label><span>${tr('Location','地区')}</span><select id="outcome-location"><option value="all">${tr('All locations','所有地区')}</option><option value="ca">${tr('California','加州')}</option><option value="other">${tr('Outside California','加州以外')}</option></select></label><label><span>${tr('Sort by','排序')}</span><select id="outcome-sort"><option value="featured">${tr('Featured schools','重点学校')}</option><option value="rate">${tr('Highest sample rate','示例录取率最高')}</option><option value="count">${tr('Most sample admits','示例录取人数最多')}</option><option value="name">${tr('School name','学校名称')}</option></select></label></div>
 <div class="outcome-table-header"><span id="outcome-results" aria-live="polite"></span><span>${tr('Edmore sample admission rate','Edmore 示例录取率')}</span></div><div class="outcome-list" id="outcome-list"></div><button type="button" id="outcome-more" class="outcome-more"></button></div>
 <div class="outcome-footer"><strong>${tr('Illustrative figures only.','仅为示例数据。')}</strong> ${tr('Every numerator and denominator is fictional. Rates = admitted Edmore sample applicants ÷ Edmore sample applicants to the same school. The overall rate uses all listed applications, not unique students. These are NOT actual Edmore results, school-wide acceptance rates, guarantees or predicted individual chances.','所有录取及申请人数均为虚构示例。录取率 = 该校录取的 Edmore 示例申请者 ÷ Edmore 申请该校的示例申请者。总录取率按各校申请人次计算，并非独立学生人数。并不代表 Edmore 实际成果、学校整体录取率、保证或个人录取概率。')}</div><div class="outcome-convert"><div><h3>${tr('Build a stronger application with Edmore.','和 Edmore 一起，为申请做充分准备。')}</h3><p>${tr('Meet with an advisor to discuss your student’s current profile, target schools and a personalized preparation plan.','与升学顾问交流学生现状、目标学校及个性化准备方案。')}</p></div><a class="button outcome-primary-cta" href="${consultation()}">${tr('Request your personalized plan','预约个性化规划')}</a></div></div>
 ${isHome?`<div class="outcome-home-bottom"><a href="admissions.html#admission-rate-explorer">${tr('Explore admissions planning','了解升学规划')}</a></div>`:''}</div>`;
 mount.querySelectorAll('[data-kind]').forEach(b=>b.addEventListener('click',()=>{state.type=b.dataset.kind;state.query='';state.location='all';state.sort='featured';state.expanded=false;renderShell()}));
 const search=mount.querySelector('#outcome-search');search.value=state.query;search.addEventListener('input',()=>{state.query=search.value;state.expanded=false;renderRows()});
 const location=mount.querySelector('#outcome-location');location.value=state.location;location.addEventListener('change',()=>{state.location=location.value;state.expanded=false;renderRows()});
 const sort=mount.querySelector('#outcome-sort');sort.value=state.sort;sort.addEventListener('change',()=>{state.sort=sort.value;renderRows()});
 mount.querySelector('#outcome-more').addEventListener('click',()=>{state.expanded=!state.expanded;renderRows()});
 renderRows();
}
function renderRows(){
 const all=records(state.type),ca=all.filter(s=>s.region==='CA'),outside=all.filter(s=>s.region!=='CA'),denom=total(all);
 mount.querySelectorAll('[data-kind]').forEach(b=>{const on=b.dataset.kind===state.type;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))});
 const submitted=applicantTotal(all), rate=denom/submitted*100;
 mount.querySelector('#outcome-overview').innerHTML=`<div class="outcome-stat-main outcome-rate-hero"><span class="outcome-rate-kicker">${tr('EDMORE ADMISSION RATE · DEMO','EDMORE 录取率 · 演示')}</span><div class="outcome-rate-value"><strong>${percent(rate)}</strong><span class="outcome-rate-demo">${tr('SAMPLE','示例')}</span></div><div class="outcome-rate-track" role="img" aria-label="${tr('Illustrative admission rate','示例录取率')} ${percent(rate)}"><i style="width:${rate}%"></i></div><small>${denom} ${tr('admitted /','录取 /')} ${submitted} ${tr('sample applications','示例申请人次')}</small></div><div class="outcome-stat"><span>${tr('Sample admission offers','示例录取总人次')}</span><strong>${denom}</strong><small>${tr('Across listed schools, not unique students','示例录取人次，非独立学生人数')}</small></div><div class="outcome-stat outcome-rate-schools"><span>${tr('Schools in this demo','演示涵盖学校')}</span><strong>${all.length}</strong><small>${tr('California & nationwide','加州及美国各地')}</small></div>`;
 const q=state.query.toLowerCase().trim();let filtered=all.filter(s=>(state.location==='all'||(state.location==='ca'?s.region==='CA':s.region!=='CA'))&&(!q||[s.name,s.cn,s.city,s.region].join(' ').toLowerCase().includes(q)));
 if(state.sort==='rate')filtered.sort((a,b)=>b.rate-a.rate||a.i-b.i);
 if(state.sort==='count')filtered.sort((a,b)=>b.count-a.count||a.i-b.i);
 if(state.sort==='name')filtered.sort((a,b)=>a.name.localeCompare(b.name));
 const visible=state.expanded?filtered:filtered.slice(0,8);
 mount.querySelector('#outcome-results').textContent=tr(filtered.length+(filtered.length===1?' school':' schools'),filtered.length+' 所学校');
 mount.querySelector('#outcome-list').innerHTML=visible.length?visible.map(s=>`<article class="outcome-row"><div class="outcome-monogram" aria-hidden="true">${s.mark}</div><div class="outcome-school"><strong>${name(s)}</strong><small>${s.city} · ${s.count}/${s.applicants} ${tr('sample applications admitted','示例申请录取')}</small></div><div class="outcome-bar" aria-hidden="true"><span style="width:${s.rate}%"></span></div><div class="outcome-number"><b>${percent(s.rate)}</b><small>${tr('DEMO RATE','演示录取率')}</small></div></article>`).join(''):`<p class="outcome-empty">${tr('No schools match your search. Try another name or location.','没有符合条件的学校，请更换名称或地区。')}</p>`;
 const more=mount.querySelector('#outcome-more');more.hidden=filtered.length<=8;more.textContent=state.expanded?tr('Show fewer schools','收起学校'):tr('View all '+filtered.length+' schools','查看全部 '+filtered.length+' 所学校');
}
renderShell();document.querySelector('#language')?.addEventListener('click',()=>setTimeout(renderShell,0));
})();
