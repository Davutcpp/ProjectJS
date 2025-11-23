import {api} from '../api.js';
import {renderSchedule} from '../components/scheduleTable.js';

export async function loadSchedulePage(container){
  container.innerHTML = `<h2>Расписание занятий</h2><div id="schedule-wrap"></div>`;
  try{
    const data = await api.getSchedule();
    const wrap = document.getElementById('schedule-wrap');
    renderSchedule(wrap, data);
  }catch(e){ container.innerHTML += '<p>Ошибка загрузки расписания</p>'; }
}
