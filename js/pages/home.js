import {initSlider} from '../components/slider.js';
export async function loadHome(container){
  container.innerHTML = `
    <section class="hero">
      <div class="hero-left">
        <h1>STEP GYM — Сделай шаг к лучшей форме</h1>
        <p>Персональные тренировки, групповые занятия и поддержка профессиональных тренеров.</p>
        <div style="display:flex;gap:10px;margin-top:12px">
          <a href="schedule" data-link class="btn">Посмотреть расписание</a>
          <a href="trainers" data-link class="btn">Наши тренеры</a>
        </div>
      </div>
      <div class="hero-right card" id="hero-slider-wrap"></div>
    </section>
    <section style="margin-top:18px">
      <h3>Популярные программы</h3>
      <div class="trainers-grid" id="mini-cards"></div>
    </section>
  `;

  const sliderWrap = document.getElementById('hero-slider-wrap');
  initSlider(sliderWrap, ['/assets/images/hero1.jpg','/assets/images/hero2.jpg']);

  try{
    const res = await fetch('/data/trainers.json');
    const trainers = await res.json();
    const mini = document.getElementById('mini-cards');
    trainers.slice(0,3).forEach(t => {
      const div = document.createElement('div');
      div.className = 'trainer-card card';
      div.innerHTML = `
        <img src="${t.image}" alt="${t.name}" />
        <h4>${t.name}</h4>
        <p>${t.specialization}</p>
      `;
      mini.appendChild(div);
    });
  }catch(e){ console.error(e); }
}
