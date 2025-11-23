export function renderHeader(){
  const tryBtn = document.getElementById('try-btn');
  if(tryBtn){
    tryBtn.addEventListener('click', ()=>{
      const ev = new PopStateEvent('popstate');
      history.pushState({},'', '/schedule');
      window.dispatchEvent(ev);
    });
  }
}
