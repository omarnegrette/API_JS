const photos = [
  {
    id: 1,
    title: "Marihuana",
    location: "Selva Negra, Alemania",
    category: "naturaleza",
    date: "Marzo 1999",
    photographer: "MARCELA",
    desc: "La marihuana es una mezcla verde, marrón o gris de partes desmenuzadas y secas de la planta de marihuana. La planta contiene sustancias químicas que actúan en el cerebro y pueden cambiar su estado de ánimo o conciencia.",
    tags: ["bosque", "VENTA", "SOL"],
    camera: "Canon R5 · 24mm · f/2.8",
    img: "https://marihuanaautofloreciente.es/wp-content/uploads/2025/01/la-guia-completa-sobre-la-marihuana-autofloreciente-todo-lo-que-necesitas-saber.jpg"
  },

  {
    id: 2,
    title: "Ciudad de china",
    location: "china, noche ",
    category: "arquitectura",
    date: "Julio 2024",
    photographer: "ALIS",
    desc: "La vida nocturna en China es una experiencia única que combina la belleza natural con la rica cultura. Desde la vibrante vida en Chongqing hasta la tranquilidad en la ciudad de Hong Kong, cada lugar ofrece una atmósfera especial. Las ciudades de noche en China son un espectáculo visual, con edificios iluminados, calles animadas y paisajes nocturnos impresionantes. Para aquellos interesados en cuidar de China durante la noche, hay muchas opciones disponibles para disfrutar de la belleza y la cultura de la ciudad.",
    tags: ["ciudad", "noche", "geometría"],
    camera: "Sony A7IV · 16mm · f/4",
    img: "https://blog.stafftraveler.com/wp-content/uploads/2019/04/raj-eiamworakul-523863-unsplash.jpg"
  },

  {
    id: 3,
    title: "Arbol de la vida",
    location: "Colombia",
    category: "vida",
    date: "Enero 2025",
    photographer: "NICO",
    desc: "La vida (del latín: vita)es un concepto difícil de definir satisfactoriamente, depende del enfoque con que se estudie; pero en general es la propiedad que distingue a la materia basada en procesos biológicos y auto sostenimiento, de la materia que no los tiene; pero estas definiciones son la consecuencia o características de la vida para otros estudiosos.",
    tags: ["Ciudad", "cultura", "colores"],
    camera: "Fuji XT5 · 35mm · f/1.4",
    img: "https://concepto.de/wp-content/uploads/2023/01/arbol-de-la-vida-Yggdrasil-e1673720196607.jpg"
  },

  {
    id: 4,
    title: "Mirada Profunda",
    location: "Medellin, Colombia",
    category: "retrato",
    date: "Febrero 2025",
    photographer: "A. Rodríguez",
    desc: "Un anciano descansa a la sombra de su portal. Sus ojos cuentan décadas de historias que ningún libro podría contener.",
    tags: ["retrato", "humanidad", "luz"],
    camera: "Leica Q2 · 28mm · f/2",
    img: "https://mundoarte.net/wp-content/uploads/2022/10/1665173106_758_Artistas-de-retratos-famosos-Los-mejores-artistas-de-pintura.jpg"
  },

  {
    id: 5,
    title: "Oceano",
    location: "Portugal",
    category: "naturaleza",
    date: "Noviembre 2024",
    photographer: "Omar jose",
    desc: "El mar es el sistema interconectado de todas las aguas oceánicas de la Tierra, incluidos los océanos Atlántico, Pacífico, Índico, Meridional y Ártico.[6]​ Sin embargo, la palabra «mar» también puede usarse para designar ciertos cuerpos de agua específicos, mucho más pequeños, como el mar del Norte o el mar Rojo. ",
    tags: ["océano", "fuerza", "azul"],
    camera: "Nikon Z9 · 400mm · f/5.6",
    img: "https://storage.needpix.com/rsynced_images/landscape-2261623_1280.jpg"
  },

  {
    id: 6,
    title: "Pasaje Gótico",
    location: "Praga, República Checa",
    category: "arquitectura",
    date: "Octubre 2024",
    photographer: "M. Novák",
    desc: "Un callejón adoquinado serpentea entre edificios medievales. La luz de las farolas crea sombras largas que parecen del siglo XIV.",
    tags: ["medieval", "noche", "historia"],
    camera: "Sigma fp · 21mm · f/3.5",
    img: "https://cdn.pixabay.com/photo/2016/03/29/20/33/birds-1289268_1280.jpg"
  },

  {
    id: 7,
    title: "Metro de Tokio",
    location: "Shinjuku, Japón",
    category: "vida",
    date: "Abril 2024",
    photographer: "Y. Tanaka",
    desc: "La hora punta en Shinjuku: 3.5 millones de personas pasan por esta estación cada día. Un ballet coreografiado de exactitud y silencio.",
    tags: ["urbano", "movimiento", "japón"],
    camera: "Ricoh GR IIIx · 40mm · f/2.8",
    img: "https://i.pinimg.com/originals/1f/5f/c1/1f5fc14d2272106bff78ab411aa9c769.png"
  },

  {
    id: 8,
    title: "Desierto Rojo",
    location: "Wadi Rum, Jordania",
    category: "naturaleza",
    date: "Mayo 2024",
    photographer: "Alis negrette",
    desc: "Las formaciones rocosas de arenisca roja se elevan como catedrales en el silencio absoluto del desierto beduino. Marte en la Tierra.",
    tags: ["desierto", "rojo", "aridez"],
    camera: "Canon R6 · 14mm · f/8",
    img: "https://media.urgente24.com/p/c610458edf8254a55a902c75d9e9fb41/adjuntos/319/imagenes/003/160/0003160123/1jpg.jpg"
  },

  {
    id: 9,
    title: "Taller",
    location: "Aurora",
    category: "retrato",
    date: "Junio 2024",
    photographer: "G. Ferrari",
    desc: "Un taller de motocicletas es un lugar especializado donde se llevan a cabo diversas actividades relacionadas con el mantenimiento, reparación y mejora de las motos.",
    tags: ["arte", "trabajo",],
    camera: "Leica M11 · 50mm · f/1.2",
    img: "https://moto-tron.co/wp-content/uploads/HP-SDIM0007.jpg"
  },

  {
    id: 10,
    title: "Puente Colgante",
    location: "Colombia, Medellin ",
    category: "arquitectura",
    date: "Agosto 2024",
    photographer: "Marcela",
    desc: "El puente al fin del mundo se extiende sobre el canal Beagle mientras los últimos rayos de sol tiñen las montañas de naranja y violeta.",
    tags: ["puente", "patagonia", "ocaso"],
    camera: "Nikon Z7II · 24-70mm · f/5.6",
    img: "https://usercontent.one/wp/blog.bujaldon-sl.net/wp-content/uploads/2022/07/suspension-bridge-g5ce7d2821_1920.jpg?media=1645543391"
  }

];

let currentFilter = 'all';
let currentIndex = 0;
let filtered = [...photos];

function getFiltered() {
  return currentFilter === 'all' ? photos : photos.filter(p => p.category === currentFilter);
}

function renderGallery() {
  filtered = getFiltered();
  const gallery = document.getElementById('gallery');
  const countBar = document.getElementById('countBar');
  countBar.textContent = `Mostrando ${filtered.length} foto${filtered.length !== 1 ? 's' : ''}`;

gallery.innerHTML = filtered.map((p, i) => `
    <div class="card" data-index="${i}">
      <img src="${p.img}" alt="${p.title}" loading="lazy">
      <div class="card-body">
        <div class="card-number">Nº ${String(p.id).padStart(2,'0')} / ${currentFilter === 'all' ? '10' : filtered.length}</div>
        <div class="card-title">${p.title}</div>
        <div class="card-location">${p.location}</div>
        <div class="card-desc">${p.desc}</div>
        <div class="card-footer">
          <div class="card-tags">${p.tags.slice(0,2).map(t=>`<span class="tag">${t}</span>`).join('')}</div>
          <div class="card-date">${p.date}</div>
        </div>
      </div>
    </div>
  `).join('');

  gallery.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => openLightbox(+card.dataset.index));
  });
}

function openLightbox(index) {
  currentIndex = index;
  updateLightbox();
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function updateLightbox() {
  const p = filtered[currentIndex];
  document.getElementById('lbImg').src = p.img;
  document.getElementById('lbImg').alt = p.title;
  document.getElementById('lbNumber').textContent = `Foto ${String(p.id).padStart(2,'0')} — ${p.category}`;
  document.getElementById('lbTitle').textContent = p.title;
  document.getElementById('lbLocation').textContent = '◎ ' + p.location;
  document.getElementById('lbDesc').textContent = p.desc;
  document.getElementById('lbMeta').innerHTML = `
    Fecha · ${p.date}<br>
    Fotógrafo · ${p.photographer}<br>
    Cámara · ${p.camera}<br>
    Etiquetas · ${p.tags.join(', ')}
  `;
}

// Filter buttons
document.getElementById('filterBar').addEventListener('click', e => {
  if (!e.target.matches('.filter-btn')) return;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  e.target.classList.add('active');
  currentFilter = e.target.dataset.filter;
  renderGallery();
});

// Lightbox controls
document.getElementById('lbClose').addEventListener('click', closeLightbox);
document.getElementById('lightbox').addEventListener('click', e => {
  if (e.target === document.getElementById('lightbox')) closeLightbox();
});

document.getElementById('lbPrev').addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + filtered.length) % filtered.length;
  updateLightbox();
});

document.getElementById('lbNext').addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % filtered.length;
  updateLightbox();
});

document.addEventListener('keydown', e => {
  if (!document.getElementById('lightbox').classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') { currentIndex = (currentIndex + 1) % filtered.length; updateLightbox(); }
  if (e.key === 'ArrowLeft')  { currentIndex = (currentIndex - 1 + filtered.length) % filtered.length; updateLightbox(); }
});

// Init
renderGallery();