import {api} from '../api.js';
import {createTrainerCard} from '../components/trainersCard.js';

export async function loadTrainersPage(container){
  container.innerHTML = `<h2>Наши тренеры</h2><div class="trainers-grid" id="trainers-list"></div>`;
  try{
    const trainers = await api.getTrainers();
    const list = document.getElementById('trainers-list');
    trainers.forEach(t => list.appendChild(createTrainerCard(t)));
  }catch(e){ container.innerHTML += '<p>Ошибка загрузки тренеров</p>'; }
}
