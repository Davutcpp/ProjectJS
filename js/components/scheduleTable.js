export function renderSchedule(container, data){
  const table = document.createElement('table');
  table.className = 'table card';

  const thead = document.createElement('thead');
  const headerRow = document.createElement('tr');
  headerRow.innerHTML = '<th>Время</th>' + data.days.map(d=>`<th>${d}</th>`).join('');
  thead.appendChild(headerRow);
  table.appendChild(thead);

  const tbody = document.createElement('tbody');
  data.times.forEach(t => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${t}</td>` + data.events[t].map(ev=>`<td>${ev}</td>`).join('');
    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
  container.innerHTML = '';
  container.appendChild(table);
}
