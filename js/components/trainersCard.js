export function createTrainerCard(t){
  const div = document.createElement('div');
  div.className = 'trainer-card card';
  div.innerHTML = `
    <img src="${t.image}" alt="${t.name}" />
    <h4>${t.name}</h4>
    <p>${t.specialization} • ${t.experience} лет</p>
    <button class="btn" data-id="${t.id}">Подробнее</button>
  `;
  return div;
}
