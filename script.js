const API_URL = 'http://localhost:3000/movies';
const moviesContainer = document.getElementById('movies');
const loader = document.getElementById('loader');
const searchInput = document.getElementById('search');
const genreSelect = document.getElementById('genre');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const pageSpan = document.getElementById('page');

let page = 1;
const limit = 4;

// 🔄 CARGAR PELÍCULAS
async function loadMovies() {
  loader.classList.remove('hidden');
  moviesContainer.innerHTML = '';

  let url = `${API_URL}?_page=${page}&_limit=${limit}`;

  if (searchInput.value) {
    url += `&title_like=${searchInput.value}`;
  }

  if (genreSelect.value) {
    url += `&genre=${genreSelect.value}`;
  }

  const res = await fetch(url);
  const data = await res.json();

  loader.classList.add('hidden');

  data.forEach(movie => {
    moviesContainer.innerHTML += `
      <div class="bg-gray-800 rounded p-4 text-center">
        <img src="${movie.poster}" class="w-full h-60 object-cover rounded mb-3">
        <h2 class="font-bold">${movie.title}</h2>
        <p class="text-sm text-gray-400">${movie.genre} • ${movie.year}</p>
        <p class="text-yellow-400">⭐ ${movie.rating}</p>
      </div>
    `;
  });

  pageSpan.textContent = `Página ${page}`;
}

// 🔍 BUSCAR
searchInput.addEventListener('input', () => {
  page = 1;
  loadMovies();
});

// 🎭 FILTRAR
genreSelect.addEventListener('change', () => {
  page = 1;
  loadMovies();
});

// ⏮️ ⏭️ PAGINACIÓN
prevBtn.addEventListener('click', () => {
  if (page > 1) {
    page--;
    loadMovies();
  }
});

nextBtn.addEventListener('click', () => {
  page++;
  loadMovies();
});

// 🚀 INICIO
loadMovies();
