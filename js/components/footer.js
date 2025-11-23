export function renderFooter(){
  const yearEls = document.querySelectorAll('.site-footer .year');
  yearEls.forEach(el => el.textContent = new Date().getFullYear());
}
