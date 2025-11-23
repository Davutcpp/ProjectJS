export async function loadContactsPage(container){
  container.innerHTML = `
    <h2>Контакты</h2>
    <div class="card">
      <p>Адрес: г. Баку, ул. Примерная, 10</p>
      <p>Тел: +994 12 345 67 89</p>
      <p>Email: info@stepgym.example</p>
    </div>
    <div style="margin-top:12px" class="card">
      <h3>Свяжитесь с нами</h3>
      <form id="contact-form">
        <div><input name="name" placeholder="Имя" required /></div>
        <div><input name="email" placeholder="Email" required type="email"/></div>
        <div><textarea name="msg" placeholder="Сообщение" required></textarea></div>
        <div><button class="btn" type="submit">Отправить</button></div>
      </form>
    </div>
  `;
  document.getElementById('contact-form').addEventListener('submit', e=>{
    e.preventDefault();
    alert('Спасибо! Ваше сообщение отправлено (в демо оно не уходит).');
    e.target.reset();
  });
}
