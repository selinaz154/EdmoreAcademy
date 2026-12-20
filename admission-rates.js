/* Campus and school directory. These are real institutions to explore,
 * not a claim about Edmore students' admissions. No student records are shown. */
(() => {
  const mount = document.querySelector('#admission-rate-explorer');
  if (!mount) return;
  const schools = {
    college: [
      ['University of California, Los Angeles', '加州大学洛杉矶分校', 'Los Angeles, CA'],
      ['University of California, Berkeley', '加州大学伯克利分校', 'Berkeley, CA'],
      ['Stanford University', '斯坦福大学', 'Stanford, CA'],
      ['Cornell University', '康奈尔大学', 'Ithaca, NY'],
      ['University of Southern California', '南加州大学', 'Los Angeles, CA'],
      ['University of California, San Diego', '加州大学圣地亚哥分校', 'La Jolla, CA']
    ],
    school: [
      ['Harvard-Westlake School', '哈佛西湖学校', 'Los Angeles, CA'],
      ['Polytechnic School', '波利理工学校', 'Pasadena, CA'],
      ['Flintridge Preparatory School', '弗林特里奇预备学校', 'La Cañada Flintridge, CA'],
      ['The Webb Schools', '韦伯中学', 'Claremont, CA'],
      ['Westridge School', '韦斯特里奇女校', 'Pasadena, CA'],
      ['Phillips Academy Andover', '安多弗菲利普斯中学', 'Andover, MA']
    ]
  };
  const tr = (en, zh) => document.documentElement.lang === 'zh' ? zh : en;
  let kind = mount.dataset.default === 'school' ? 'school' : 'college';
  const consultation = () => kind === 'college'
    ? 'contact.html?interest=College%20admissions'
    : 'contact.html?interest=Other&project=Private%20high%20school%20admissions';

  const spotlights = {
    college: {
      image: 'admissions-ucla.jpg', en: 'UCLA', zh: '加州大学洛杉矶分校',
      place: 'Royce Hall · Los Angeles, California', placeZh: '罗伊斯大厅 · 加州洛杉矶',
      photo: 'NativeForeigner / Wikimedia Commons', license: 'CC BY-SA 3.0',
      source: 'https://commons.wikimedia.org/wiki/File:Royce_Hall_edit.jpg',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
    },
    school: {
      image: 'admissions-andover.jpg', en: 'Phillips Academy Andover', zh: '安多弗菲利普斯中学',
      place: 'Samuel Phillips Hall · Andover, Massachusetts', placeZh: '塞缪尔·菲利普斯大厅 · 马萨诸塞州安多弗',
      photo: 'Daderot / Wikimedia Commons', license: 'CC0',
      source: 'https://commons.wikimedia.org/wiki/File:Samuel_Phillips_Hall_-_Phillips_Academy_Andover_-_Andover,_Massachusetts_-_DSC05310.jpg',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/'
    }
  };

  function render() {
    const selected = schools[kind];
    const campus = spotlights[kind];
    mount.innerHTML = `<div class="wrap results-wrap">
      <div class="results-heading">
        <h2>${tr('Explore your next school','探索理想院校')}</h2>
        <a class="button results-cta" href="${consultation()}">${tr('Book an admissions consultation','预约升学咨询')}</a>
      </div>
      <div class="results-toolbar">
        <div class="results-tabs" role="group" aria-label="${tr('Admissions category','录取类别')}">
          <button type="button" data-kind="college" aria-pressed="${kind === 'college'}">${tr('College & university','大学录取')}</button>
          <button type="button" data-kind="school" aria-pressed="${kind === 'school'}">${tr('Private high school','私立高中录取')}</button>
        </div>
      </div>
      <div class="results-editorial">
        <figure class="results-campus">
          <img class="results-campus-image" src="${campus.image}" alt="${tr(campus.place,campus.placeZh)}" width="960" height="640" loading="lazy">
          <figcaption>
            <span class="results-campus-location">${tr(campus.place,campus.placeZh)}</span>
            <h3>${tr(campus.en,campus.zh)}</h3>
            <p class="results-photo-credit"><a href="${campus.source}" target="_blank" rel="noopener noreferrer">${campus.photo}</a> · <a href="${campus.licenseUrl}" target="_blank" rel="noopener noreferrer">${campus.license}</a></p>
          </figcaption>
        </figure>
        <div class="results-records">
          <div class="results-records-heading">
            <h3>${tr('Schools to explore','院校一览')}</h3>
            <p class="results-disclosure" role="note">${tr('Explore academic fit, campus life and application requirements with an Edmore advisor.','与 Edmore 顾问一起了解院校特色、校园生活与申请要求。')}</p>
          </div>
          <div class="results-table-heading" aria-hidden="true"><span>${tr('School','院校')}</span><span>${tr('Location','所在地')}</span></div>
          <div class="results-list" aria-live="polite">${selected.map(([name, cn, location]) => `
            <article class="result-entry">
              <div class="result-school"><h4>${tr(name,cn)}</h4>${tr('','<p>'+name+'</p>')}</div>
              <span class="result-location">${location}</span>
            </article>`).join('')}</div>
        </div>
      </div>
      <div class="results-conversion"><div><h3>${tr('Where will your child go next?','下一站，从这里出发。')}</h3><p>${tr('Build a personalized school list and application plan with Edmore.','与 Edmore 顾问一起制定个性化选校与申请方案。')}</p></div><a class="button light" href="${consultation()}">${tr('Discuss your child’s goals','与升学顾问交流')}</a></div>
    </div>`;
    mount.querySelectorAll('[data-kind]').forEach(button => button.addEventListener('click', () => { kind = button.dataset.kind; render(); mount.querySelector(`[data-kind="${kind}"]`).focus(); }));
  }
  render();
  document.querySelector('#language')?.addEventListener('click', () => setTimeout(render,0));
})();
