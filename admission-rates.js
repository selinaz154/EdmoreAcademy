/*
 * DEMONSTRATION DATA ONLY. These are fictional sample counts for demonstrating
 * an outcome dashboard, NOT verified Edmore student admissions or testimonials.
 * Replace with verified aggregate counts before removing demo disclosures.
 * Each count represents distinct students within that school in a hypothetical
 * cumulative history; students may appear at multiple schools.
 */
(() => {
const mount=document.querySelector('#admission-rate-explorer'); if(!mount)return;
const sample={
college:[
['Harvard University','哈佛大学','Massachusetts','MA',3,'H'],
['Stanford University','斯坦福大学','California','CA',4,'S'],
['MIT','麻省理工学院','Massachusetts','MA',2,'MIT'],
['Yale University','耶鲁大学','Connecticut','CT',2,'Y'],
['Princeton University','普林斯顿大学','New Jersey','NJ',2,'P'],
['Columbia University','哥伦比亚大学','New York','NY',4,'C'],
['Cornell University','康奈尔大学','New York','NY',5,'CU'],
['University of Pennsylvania','宾夕法尼亚大学','Pennsylvania','PA',3,'P'],
['UC Berkeley','加州大学伯克利分校','California','CA',16,'B'],
['UCLA','加州大学洛杉矶分校','California','CA',18,'LA'],
['USC','南加州大学','California','CA',12,'SC'],
['UC San Diego','加州大学圣地亚哥分校','California','CA',21,'SD'],
['UC Irvine','加州大学尔湾分校','California','CA',15,'I'],
['UC Santa Barbara','加州大学圣塔芭芭拉分校','California','CA',11,'SB'],
['NYU','纽约大学','New York','NY',7,'NY'],
['Duke University','杜克大学','North Carolina','NC',3,'D'],
['Northwestern University','西北大学','Illinois','IL',3,'NU'],
['University of Michigan','密歇根大学','Michigan','MI',6,'M']
],
school:[
['Harvard-Westlake School','哈佛西湖学校','Los Angeles, CA','CA',8,'HW'],
['Flintridge Preparatory School','弗林特里奇预备学校','La Cañada Flintridge, CA','CA',9,'FP'],
['Polytechnic School','波利理工学校','Pasadena, CA','CA',7,'PS'],
['The Webb Schools','韦伯中学','Claremont, CA','CA',6,'W'],
['Westridge School','韦斯特里奇女校','Pasadena, CA','CA',4,'WS'],
['Mayfield Senior School','梅菲尔德女校','Pasadena, CA','CA',5,'MS'],
['The Thacher School','撒切尔学校','Ojai, CA','CA',2,'T'],
['Cate School','凯特中学','Carpinteria, CA','CA',3,'C'],
['Phillips Academy Andover','菲利普斯安多佛中学','Andover, MA','MA',3,'A'],
['Phillips Exeter Academy','菲利普斯埃克塞特中学','Exeter, NH','NH',2,'E'],
['Choate Rosemary Hall','乔特罗斯玛丽中学','Wallingford, CT','CT',3,'CR'],
['The Lawrenceville School','劳伦斯维尔中学','Lawrenceville, NJ','NJ',2,'L'],
['The Hotchkiss School','霍奇基斯中学','Lakeville, CT','CT',2,'H'],
['Deerfield Academy','迪尔菲尔德学院','Deerfield, MA','MA',2,'DA']
]};
const tr=(en,zh)=>document.documentElement.lang==='zh'?zh:en;
const state={type:mount.dataset.default||'college',location:'all',query:'',sort:'featured',expanded:false};
const records=kind=>sample[kind].map(([name,cn,city,region,count,mark],i)=>({name,cn,city,region,count,mark,i}));
const total=arr=>arr.reduce((n,s)=>n+s.count,0);
const name=s=>tr(s.name,s.cn+' · '+s.name);
function renderShell(){
 const isHome=mount.dataset.home==='true';
 mount.innerHTML=`<div class="wrap outcome-wrap">
 <div class="outcome-heading"><div><div class="outcome-eyebrow"><span class="outcome-demo-label">${tr('DEMO DATA · NOT VERIFIED','演示数据 · 非真实录取记录')}</span><span>${tr('EDMORE ADMISSIONS OUTCOMES','EDMORE 升学成果展示')}</span></div><h2>${tr('Big dreams. A world of possibilities.','从理想出发，走向更广阔的世界。')}</h2><p>${tr('Explore what an Edmore admissions outcomes dashboard will look like, with sample counts of students admitted to leading private high schools and universities.','探索 Edmore 升学成果展示，了解知名私立高中及大学的示例录取学生人数。')}</p></div><a class="button" href="contact.html">${tr('Plan your next step','预约升学规划')}</a></div>
 <div class="outcome-dashboard">
 <div class="outcome-tabs" aria-label="${tr('Admissions category','录取类别')}"><button type="button" data-kind="college">${tr('College admissions','大学录取')}</button><button type="button" data-kind="school">${tr('Private high school admissions','私立高中录取')}</button></div>
 <div id="outcome-overview" class="outcome-overview"></div>
 <div class="outcome-data"><div class="outcome-controls"><label><span>${tr('Find a school','搜索学校')}</span><input id="outcome-search" type="search" placeholder="${tr('Search by school or location','搜索学校或地区')}" autocomplete="off"></label><label><span>${tr('Location','地区')}</span><select id="outcome-location"><option value="all">${tr('All locations','所有地区')}</option><option value="ca">${tr('California','加州')}</option><option value="other">${tr('Outside California','加州以外')}</option></select></label><label><span>${tr('Sort by','排序')}</span><select id="outcome-sort"><option value="featured">${tr('Featured schools','重点学校')}</option><option value="count">${tr('Most sample admits','示例录取人数最多')}</option><option value="name">${tr('School name','学校名称')}</option></select></label></div>
 <div class="outcome-table-header"><span id="outcome-results" aria-live="polite"></span><span>${tr('Sample students admitted','示例录取学生人数')}</span></div><div class="outcome-list" id="outcome-list"></div><button type="button" id="outcome-more" class="outcome-more"></button></div>
 <div class="outcome-footer"><strong>${tr('Illustrative figures only.','仅为示例数据。')}</strong> ${tr('These numbers are fictional and do not represent actual Edmore students, historical acceptances or guarantees. Counts across schools may include the same hypothetical student more than once.','以上数字均为虚构示例，不代表 Edmore 实际学生、历史录取或结果保证。不同学校的录取人数可能包含同一位示例学生。')}</div></div>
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
 const caPercent=total(ca)/denom*100;
 mount.querySelector('#outcome-overview').innerHTML=`<div class="outcome-stat-main"><span>${tr('Illustrative admission offers','示例录取总人次')}</span><strong>${denom}</strong><small>${tr('Sample offers, not unique students','示例录取人次，非独立学生人数')}</small></div><div class="outcome-stat"><span>${tr('Schools represented in demo','示例涵盖学校')}</span><strong>${all.length}</strong><small>${tr('Across the United States','覆盖美国多地')}</small></div><div class="outcome-region"><span>${tr('Sample geographic breakdown','示例地区分布')}</span><div class="outcome-segment" role="img" aria-label="${tr('California','加州')} ${total(ca)}, ${tr('Outside California','加州以外')} ${total(outside)}"><i style="width:${caPercent}%"></i><i style="width:${100-caPercent}%"></i></div><div class="outcome-region-key"><div><i></i><span>${tr('California','加州')}</span><b>${total(ca)}</b></div><div><i></i><span>${tr('Outside California','加州以外')}</span><b>${total(outside)}</b></div></div></div>`;
 const q=state.query.toLowerCase().trim();let filtered=all.filter(s=>(state.location==='all'||(state.location==='ca'?s.region==='CA':s.region!=='CA'))&&(!q||[s.name,s.cn,s.city,s.region].join(' ').toLowerCase().includes(q)));
 if(state.sort==='count')filtered.sort((a,b)=>b.count-a.count||a.i-b.i);
 if(state.sort==='name')filtered.sort((a,b)=>a.name.localeCompare(b.name));
 const max=Math.max(...all.map(s=>s.count));const visible=state.expanded?filtered:filtered.slice(0,8);
 mount.querySelector('#outcome-results').textContent=tr(filtered.length+' schools',filtered.length+' 所学校');
 mount.querySelector('#outcome-list').innerHTML=visible.length?visible.map(s=>`<article class="outcome-row"><div class="outcome-monogram" aria-hidden="true">${s.mark}</div><div class="outcome-school"><strong>${name(s)}</strong><small>${s.city}</small></div><div class="outcome-bar" aria-hidden="true"><span style="width:${s.count/max*100}%"></span></div><div class="outcome-number"><b>${s.count}</b><small>${tr('sample','示例')}</small></div></article>`).join(''):`<p class="outcome-empty">${tr('No schools match your search. Try another name or location.','没有符合条件的学校，请更换名称或地区。')}</p>`;
 const more=mount.querySelector('#outcome-more');more.hidden=filtered.length<=8;more.textContent=state.expanded?tr('Show fewer schools','收起学校'):tr('View all '+filtered.length+' schools','查看全部 '+filtered.length+' 所学校');
}
renderShell();document.querySelector('#language')?.addEventListener('click',()=>setTimeout(renderShell,0));
})();
