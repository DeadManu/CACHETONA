// Lista de rutas de fotos para la galería. Cada foto se ubicará dentro de la carpeta assets/fotos.
const photos = [
  'assets/fotos/img01.jpg',
  'assets/fotos/img02.jpg',
  'assets/fotos/img03.jpg',
  'assets/fotos/img04.jpg',
  'assets/fotos/img05.jpg',
  'assets/fotos/img06.jpg',
  'assets/fotos/img07.jpg',
  'assets/fotos/img08.jpg',
  'assets/fotos/img09.jpg',
  'assets/fotos/img10.jpg',
  'assets/fotos/img11.jpg',
  'assets/fotos/img12.jpg',
  'assets/fotos/img13.jpg',
  'assets/fotos/img14.jpg',
  'assets/fotos/img15.jpg'
];

// Generar las secciones/fotos en el contenedor #slides
const slidesContainer = document.getElementById('slides');
photos.forEach((src, index) => {
  const section = document.createElement('section');
  section.className = 'slide';
  const img = document.createElement('img');
  img.src = src;
  img.alt = `Recuerdo ${index + 1}`;
  section.appendChild(img);
  slidesContainer.appendChild(section);
});

// Generar estrellas animadas de forma aleatoria
const starContainer = document.getElementById('star-container');
function createStar() {
  const star = document.createElement('div');
  star.className = 'star';
  star.style.top = `${Math.random() * 100}%`;
  star.style.left = `${Math.random() * 100}%`;
  // Variar duración de parpadeo entre 3 y 6 segundos
  const duration = 3 + Math.random() * 3;
  star.style.animationDuration = `${duration}s`;
  starContainer.appendChild(star);
  // Retirar la estrella después de su animación para no saturar el DOM
  setTimeout(() => {
    star.remove();
  }, duration * 1000);
}
// Crear varias estrellas al inicio
for (let i = 0; i < 120; i++) {
  createStar();
}
// Continuar creando estrellas cada cierto tiempo
setInterval(() => {
  createStar();
}, 500);