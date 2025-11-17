
async function loadGallery(){
  try{
    const res = await fetch('/assets/gallery.json');
    const data = await res.json();
    const container = document.getElementById('galleryContainer');
    for(const year of Object.keys(data).sort((a,b)=>b-a)){
      const div = document.createElement('div');
      div.className = 'gallery-year';
      const h = document.createElement('h3'); h.textContent = year;
      div.appendChild(h);
      const grid = document.createElement('div'); grid.className='gallery-grid';
      data[year].forEach(src=>{
        const img = document.createElement('img');
        img.src = '/' + src;
        grid.appendChild(img);
      });
      div.appendChild(grid);
      container.appendChild(div);
    }
  }catch(e){
    console.error('Gallery load failed',e);
  }
}
document.addEventListener('DOMContentLoaded', loadGallery);
