/* Admissions showcase layout. All entries below are invented examples, not
 * Edmore outcomes. Replace with verified, permission-cleared student records
 * before presenting them as actual admissions. No admission rates are shown. */
(() => {
  const mount = document.querySelector('#admission-rate-explorer');
  if (!mount) return;
  const examples = {
    college: [
      ['A. L.', 'University of California, Los Angeles', '加州大学洛杉矶分校', 'UCLA', 2030, 'Los Angeles, CA'],
      ['J. C.', 'University of California, Berkeley', '加州大学伯克利分校', 'UC Berkeley', 2030, 'Berkeley, CA'],
      ['E. W.', 'Stanford University', '斯坦福大学', 'Stanford', 2029, 'Stanford, CA'],
      ['S. H.', 'Cornell University', '康奈尔大学', 'Cornell', 2030, 'Ithaca, NY'],
      ['M. Z.', 'University of Southern California', '南加州大学', 'USC', 2029, 'Los Angeles, CA'],
      ['R. T.', 'University of California, San Diego', '加州大学圣地亚哥分校', 'UC San Diego', 2030, 'La Jolla, CA']
    ],
    school: [
      ['K. L.', 'Harvard-Westlake School', '哈佛西湖学校', 'HW', 2030, 'Los Angeles, CA'],
      ['A. C.', 'Polytechnic School', '波利理工学校', 'Poly', 2030, 'Pasadena, CA'],
      ['E. Z.', 'Flintridge Preparatory School', '弗林特里奇预备学校', 'Flintridge Prep', 2029, 'La Cañada Flintridge, CA'],
      ['J. W.', 'The Webb Schools', '韦伯中学', 'Webb', 2030, 'Claremont, CA'],
      ['S. Y.', 'Westridge School', '韦斯特里奇女校', 'Westridge', 2029, 'Pasadena, CA'],
      ['M. H.', 'Phillips Academy Andover', '安多弗菲利普斯中学', 'Andover', 2030, 'Andover, MA']
    ]
  };
  const tr = (en, zh) => document.documentElement.lang === 'zh' ? zh : en;
  let kind = mount.dataset.default === 'school' ? 'school' : 'college';
  let year = 'all';
  const consultation = () => kind === 'college'
    ? 'contact.html?interest=College%20admissions'
    : 'contact.html?interest=Other&project=Private%20high%20school%20admissions';

  function render() {
    const selected = examples[kind].filter(r => year === 'all' || r[4] === Number(year));
    mount.innerHTML = `<div class="wrap results-wrap">
      <div class="results-heading">
        <div><h2>${tr('Admissions results','升学录取成果')}</h2>
        <p>${tr('Explore what an individual student’s admissions result can look like, from private high school to university.','从私立高中到大学，了解学生个人录取成果的展示方式。')}</p></div>
        <a class="button results-cta" href="${consultation()}">${tr('Book an admissions consultation','预约升学咨询')}</a>
      </div>
      <div class="results-disclosure" role="note"><strong>${tr('Illustrative results','录取示例')}</strong> ${tr('These are fictional sample profiles, not actual Edmore student admissions.','以下为虚构的展示示例，并非 Edmore 学生的实际录取记录。')}</div>
      <div class="results-toolbar">
        <div class="results-tabs" role="group" aria-label="${tr('Admissions category','录取类别')}">
          <button type="button" data-kind="college" aria-pressed="${kind === 'college'}">${tr('College & university','大学录取')}</button>
          <button type="button" data-kind="school" aria-pressed="${kind === 'school'}">${tr('Private high school','私立高中录取')}</button>
        </div>
        <label class="results-year"><span>${tr('Graduating class','毕业届别')}</span><select id="results-year"><option value="all">${tr('All classes','全部届别')}</option><option value="2030">${tr('Class of 2030','2030 届')}</option><option value="2029">${tr('Class of 2029','2029 届')}</option></select></label>
      </div>
      <div class="results-grid" aria-live="polite">${selected.map(([initials, name, cn, short, classYear, location]) => `
        <article class="result-card">
          <div class="result-card-top"><span class="result-class">${tr('Class of '+classYear,classYear+' 届')}</span><span class="result-example">${tr('Sample result','示例')}</span></div>
          <div class="result-person"><span class="result-avatar" aria-hidden="true">${initials.replaceAll('.','').replaceAll(' ','')}</span><div><strong>${tr('Student','学生')} ${initials}</strong><small>${tr('Illustrative profile','示例学生')}</small></div></div>
          <div class="result-admission"><span>${tr('Admitted to','录取院校')}</span><h3>${tr(name,cn)}</h3>${tr('', '<div class="result-en">'+name+'</div>')}<p>${location}</p></div>
        </article>`).join('')}</div>
      <div class="results-conversion"><div><h3>${tr('Your child’s next chapter starts with a plan.','孩子的下一段升学旅程，从规划开始。')}</h3><p>${tr('Talk to an advisor about target schools, application strategy and a personalized preparation plan.','与顾问讨论目标院校、申请策略及个性化准备方案。')}</p></div><a class="button light" href="${consultation()}">${tr('Plan my child’s admissions journey','制定孩子的升学计划')}</a></div>
    </div>`;
    mount.querySelector('#results-year').value = year;
    mount.querySelector('#results-year').addEventListener('change', e => { year = e.target.value; render(); mount.querySelector('#results-year').focus(); });
    mount.querySelectorAll('[data-kind]').forEach(button => button.addEventListener('click', () => { kind = button.dataset.kind; year = 'all'; render(); mount.querySelector(`[data-kind="${kind}"]`).focus(); }));
  }
  render();
  document.querySelector('#language')?.addEventListener('click', () => setTimeout(render,0));
})();
