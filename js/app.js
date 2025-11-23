import {initRouter, navigateTo} from './router.js';
import {renderHeader} from './components/header.js';
import {renderFooter} from './components/footer.js';

async function loadPartial(id, url) {
  const el = document.getElementById(id);
  try{
    const res = await fetch(url);
    const html = await res.text();
    el.innerHTML = html;
  }catch(e){ console.error('partial load error', e); }
}

window.addEventListener('DOMContentLoaded', async ()=>{
  await loadPartial('header-placeholder','/partials/header.html');
  await loadPartial('footer-placeholder','/partials/footer.html');


  renderHeader();
  renderFooter();
  initRouter();


  document.body.addEventListener('click', e=>{
    const a = e.target.closest('a[data-link]');
    if(a){
      e.preventDefault();
      const href = a.getAttribute('href').replace(/^\//, '');
      navigateTo(href || '');
    }
  });

  const path = location.pathname.replace(/^\//,'') || '';
  navigateTo(path);
});

window.app = {navigateTo};
