import {loadHome} from './pages/home.js';
import {loadTrainersPage} from './pages/trainers.js';
import {loadSchedulePage} from './pages/schedule.js';
import {loadPricingPage} from './pages/pricing.js';
import {loadContactsPage} from './pages/contacts.js';

export function initRouter(){
  window.onpopstate = () => {
    const path = location.pathname.replace(/^\//,'') || '';
    navigateTo(path);
  };
}

export function navigateTo(path){

  const content = document.getElementById('content');
  switch(path){
    case 'trainers': loadTrainersPage(content); break;
    case 'schedule': loadSchedulePage(content); break;
    case 'pricing': loadPricingPage(content); break;
    case 'contacts': loadContactsPage(content); break;
    default: loadHome(content); break;
  }
  const url = path ? `/${path}` : '/';
  window.history.pushState({}, '', url);
}
