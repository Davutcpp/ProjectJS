import {api} from '../api.js';
export async function loadPricingPage(container){
  container.innerHTML = `<h2>Абонементы</h2><div class="pricing-grid" id="pricing-list"></div>`;
  try{
    const plans = await api.getPricing();
    const list = document.getElementById('pricing-list');
    list.style.display = 'grid';
    list.style.gridTemplateColumns = 'repeat(auto-fit,minmax(220px,1fr))';
    list.style.gap = '12px';
    plans.forEach(p => {
      const div = document.createElement('div');
      div.className = 'card';
      div.innerHTML = `<h3>${p.title}</h3><p>${p.price}</p><ul>${p.features.map(f=>`<li>${f}</li>`).join('')}</ul><button class="btn">Оформить</button>`;
      list.appendChild(div);
    });
  }catch(e){ container.innerHTML += '<p>Ошибка загрузки цены</p>'; }
}
