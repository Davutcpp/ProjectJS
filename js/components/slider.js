export function initSlider(container, images = []){

  if(!container) return;
  let idx = 0;
  const imgEl = document.createElement('div');
  imgEl.className = 'hero-slider';
  container.appendChild(imgEl);

  function show(i){
    imgEl.style.backgroundImage = `url(${images[i]})`;
  }
  if(images.length) show(0);
  setInterval(()=>{ if(images.length){ idx = (idx+1) % images.length; show(idx); } }, 4000);
}
