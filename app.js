// sample content
const POSTS = [
  {id:'b1',title:'5 low-maintenance vegetables for small spaces',img:'https://images.unsplash.com/photo-1582515073490-3998130f9f8f?auto=format&fit=crop&w=800&q=60',excerpt:'Grow food on balconies and windowsills with these easy picks.'},
  {id:'b2',title:'How to build a simple compost at home',img:'https://images.unsplash.com/photo-1517976487492-6b9f2a5f0b39?auto=format&fit=crop&w=800&q=60',excerpt:'Step-by-step composting for small gardens.'},
  {id:'b3',title:'Mulching hacks that save water',img:'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=60',excerpt:'Keep soil cool and moist with these materials.'}
];
const PRODUCTS = [
  {id:'p1',title:'Seed Starter Trays',price:'$9',img:'https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=800&q=60'},
  {id:'p2',title:'Biodegradable Pots',price:'$7',img:'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=60'},
  {id:'p3',title:'Rain Barrel 100L',price:'$65',img:'https://images.unsplash.com/photo-1560185127-6f7b6d1e6a9b?auto=format&fit=crop&w=800&q=60'}
];

const blogEl = document.getElementById('blog'); POSTS.forEach(p=>{
  const d = document.createElement('div'); d.className='post card';
  d.innerHTML=`<img src="${p.img}" alt="${p.title}"/><div><strong>${p.title}</strong><div class="meta" style="margin-top:6px">${p.excerpt}</div><div style="margin-top:8px"><button class="btn" data-id="${p.id}">Read</button></div></div>`;
  blogEl.appendChild(d);
});

const pg = document.getElementById('products-grid'); PRODUCTS.forEach(p=>{
  const d=document.createElement('div');d.className='product card';
  d.innerHTML=`<img src="${p.img}" style="width:100%;height:120px;object-fit:cover;border-radius:8px"/><div style="margin-top:8px"><strong>${p.title}</strong><div class="meta">${p.price}</div></div><div style="margin-top:8px"><button class="btn">Buy</button></div>`;
  pg.appendChild(d);
});

// simple interactions
document.getElementById('start').addEventListener('click', ()=>{alert('In a full site, this launches a 3-step setup for your garden.');});
document.getElementById('quiz').addEventListener('click', ()=>{alert('Quiz placeholder — choose sun, space, soil to get a plan.');});
document.getElementById('subscribe').addEventListener('click', ()=>{const v=document.getElementById('email').value; if(!v) return alert('Enter email'); alert('Subscribed: '+v)});
document.getElementById('learn').addEventListener('click', ()=>{document.getElementById('features').scrollIntoView({behavior:'smooth'});} );
document.getElementById('q').addEventListener('input',(e)=>{const q=e.target.value.toLowerCase(); const matches = POSTS.filter(p=> (p.title+p.excerpt).toLowerCase().includes(q)); blogEl.innerHTML=''; matches.forEach(p=>{const d = document.createElement('div'); d.className='post card'; d.innerHTML=`<img src="${p.img}" alt="${p.title}"/><div><strong>${p.title}</strong><div class="meta" style="margin-top:6px">${p.excerpt}</div><div style="margin-top:8px"><button class="btn" data-id="${p.id}">Read</button></div></div>`; blogEl.appendChild(d);}); if(q==='') POSTS.forEach(p=>{const d = document.createElement('div'); d.className='post card'; d.innerHTML=`<img src="${p.img}" alt="${p.title}"/><div><strong>${p.title}</strong><div class="meta" style="margin-top:6px">${p.excerpt}</div><div style="margin-top:8px"><button class="btn" data-id="${p.id}">Read</button></div></div>`; blogEl.appendChild(d);});
