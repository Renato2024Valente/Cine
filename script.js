const movies = [
  {
    id: 'general',
    title: 'The General',
    year: 1926,
    genre: 'Comédia',
    tag: 'Domínio público',
    videoId: 'aD09XM05znI',
    direct: true,
    description: 'Buster Keaton em uma das grandes comédias do cinema mudo. Exemplo de obra disponibilizada no YouTube como domínio público.'
  },
  {
    id: 'kid',
    title: 'The Kid',
    year: 1921,
    genre: 'Comédia / Drama',
    tag: 'Grátis no YouTube',
    videoId: 'Rf6rB3_t5rY',
    direct: true,
    description: 'Clássico de Charlie Chaplin com Jackie Coogan, em publicação gratuita do canal Shout! Studios.'
  },
  {
    id: 'plan9',
    title: 'Plan 9 from Outer Space',
    year: 1959,
    genre: 'Ficção científica',
    tag: 'Domínio público',
    videoId: 'rLdMotXmdp8',
    direct: true,
    description: 'Cult de ficção científica de Ed Wood em exibição gratuita, apresentado pelo canal como clássico de domínio público.'
  },
  {
    id: 'lastman',
    title: 'The Last Man on Earth',
    year: 1964,
    genre: 'Terror / Ficção',
    tag: 'Domínio público',
    videoId: 'qEeVg4V8ORM',
    direct: true,
    description: 'Vincent Price em uma história pós-apocalíptica. O upload selecionado é apresentado no YouTube como filme de domínio público.'
  },
  {
    id: 'hisgirl',
    title: 'His Girl Friday',
    year: 1940,
    genre: 'Comédia',
    tag: 'Buscar no YouTube',
    query: 'His Girl Friday 1940 full movie public domain',
    direct: false,
    description: 'Comédia clássica. Este cartão abre a busca no YouTube para você escolher uma publicação disponível em sua região.'
  },
  {
    id: 'sherlock',
    title: 'Sherlock Jr.',
    year: 1924,
    genre: 'Comédia',
    tag: 'Buscar no YouTube',
    query: 'Sherlock Jr 1924 full movie public domain',
    direct: false,
    description: 'Clássico de Buster Keaton. Use a busca integrada para encontrar uma versão gratuita disponível no YouTube.'
  },
  {
    id: 'haunted',
    title: 'House on Haunted Hill',
    year: 1959,
    genre: 'Terror',
    tag: 'Buscar no YouTube',
    query: 'House on Haunted Hill 1959 full movie public domain',
    direct: false,
    description: 'Terror clássico com Vincent Price. O botão abre a busca do YouTube por versões gratuitas disponíveis.'
  },
  {
    id: 'detour',
    title: 'Detour',
    year: 1945,
    genre: 'Noir',
    tag: 'Buscar no YouTube',
    query: 'Detour 1945 full movie public domain',
    direct: false,
    description: 'Film noir clássico. O cartão direciona para a busca no YouTube, evitando depender de um único upload.'
  }
];

const state = {
  category: 'Todos',
  search: '',
  favorites: JSON.parse(localStorage.getItem('cinelivre-favoritos') || '[]')
};

const $ = (selector) => document.querySelector(selector);
const movieGrid = $('#movieGrid');
const favoriteGrid = $('#favoriteGrid');
const favoriteEmpty = $('#favoriteEmpty');
const filters = $('#filters');
const playerModal = $('#playerModal');
const infoModal = $('#infoModal');
const youtubePlayer = $('#youtubePlayer');

const categories = ['Todos', ...new Set(movies.map(m => m.genre.split(' / ')[0]))];

function ytThumb(movie) {
  if (movie.videoId) return `https://img.youtube.com/vi/${movie.videoId}/hqdefault.jpg`;
  const fallback = {
    hisgirl: 'linear-gradient(135deg,#333842,#111318)',
    sherlock: 'linear-gradient(135deg,#4b4037,#16130f)',
    haunted: 'linear-gradient(135deg,#3a2430,#0d0b10)',
    detour: 'linear-gradient(135deg,#262c33,#090b0d)'
  };
  return fallback[movie.id] || 'linear-gradient(135deg,#30343d,#111318)';
}

function posterStyle(movie) {
  const value = ytThumb(movie);
  return value.startsWith('http') ? `background-image:url('${value}')` : `background:${value}`;
}

function isFavorite(id) { return state.favorites.includes(id); }

function movieCard(movie) {
  const actionIcon = movie.direct ? '▶' : '⌕';
  const title = movie.direct ? 'Assistir' : 'Buscar no YouTube';
  return `
    <article class="movie-card" data-id="${movie.id}">
      <div class="poster" style="${posterStyle(movie)}">
        <span class="badge">${movie.tag}</span>
        <button class="play-mini" data-action="play" data-id="${movie.id}" title="${title}">${actionIcon}</button>
        <button class="favorite-btn ${isFavorite(movie.id) ? 'active' : ''}" data-action="favorite" data-id="${movie.id}" title="Adicionar à minha lista">${isFavorite(movie.id) ? '♥' : '♡'}</button>
      </div>
      <div class="card-body" data-action="info" data-id="${movie.id}">
        <div class="card-title-row">
          <h3 class="card-title">${movie.title}</h3>
          <span class="card-year">${movie.year}</span>
        </div>
        <div class="card-meta"><span>${movie.genre}</span><span>•</span><span>YouTube</span></div>
        <p class="card-description">${movie.description}</p>
      </div>
    </article>`;
}

function renderFilters() {
  filters.innerHTML = categories.map(cat => `<button class="filter ${state.category === cat ? 'active' : ''}" data-category="${cat}">${cat}</button>`).join('');
}

function renderMovies() {
  const term = state.search.trim().toLowerCase();
  const filtered = movies.filter(movie => {
    const categoryOk = state.category === 'Todos' || movie.genre.includes(state.category);
    const searchOk = !term || `${movie.title} ${movie.genre} ${movie.year}`.toLowerCase().includes(term);
    return categoryOk && searchOk;
  });

  movieGrid.innerHTML = filtered.length
    ? filtered.map(movieCard).join('')
    : '<p class="empty">Nenhum filme encontrado com esse filtro.</p>';
}

function renderFavorites() {
  const favs = movies.filter(m => isFavorite(m.id));
  favoriteGrid.innerHTML = favs.map(movieCard).join('');
  favoriteEmpty.style.display = favs.length ? 'none' : 'block';
}

function saveFavorites() {
  localStorage.setItem('cinelivre-favoritos', JSON.stringify(state.favorites));
}

function toggleFavorite(id) {
  state.favorites = isFavorite(id)
    ? state.favorites.filter(item => item !== id)
    : [...state.favorites, id];
  saveFavorites();
  renderMovies();
  renderFavorites();
}

function openMovie(movie) {
  if (!movie) return;
  if (!movie.direct) {
    window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(movie.query)}`, '_blank', 'noopener');
    return;
  }
  $('#playerTitle').textContent = `${movie.title} (${movie.year})`;
  youtubePlayer.src = `https://www.youtube.com/embed/${movie.videoId}?autoplay=1&rel=0`;
  playerModal.classList.add('active');
  playerModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closePlayer() {
  youtubePlayer.src = '';
  playerModal.classList.remove('active');
  playerModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function openInfo(movie) {
  if (!movie) return;
  $('#infoTitle').textContent = `${movie.title} (${movie.year})`;
  $('#infoText').textContent = movie.description;
  $('#infoBadges').innerHTML = `<span>${movie.genre}</span><span>${movie.tag}</span><span>YouTube</span>`;
  infoModal.classList.add('active');
  infoModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeInfo() {
  infoModal.classList.remove('active');
  infoModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function handleGridClick(event) {
  const target = event.target.closest('[data-action]');
  if (!target) return;
  const movie = movies.find(m => m.id === target.dataset.id);
  if (target.dataset.action === 'play') openMovie(movie);
  if (target.dataset.action === 'favorite') toggleFavorite(movie.id);
  if (target.dataset.action === 'info') openInfo(movie);
}

movieGrid.addEventListener('click', handleGridClick);
favoriteGrid.addEventListener('click', handleGridClick);

filters.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-category]');
  if (!btn) return;
  state.category = btn.dataset.category;
  renderFilters();
  renderMovies();
});

$('#searchToggle').addEventListener('click', () => {
  $('#searchPanel').classList.toggle('active');
  if ($('#searchPanel').classList.contains('active')) $('#searchInput').focus();
});

$('#searchInput').addEventListener('input', (event) => {
  state.search = event.target.value;
  renderMovies();
});

$('#clearSearch').addEventListener('click', () => {
  state.search = '';
  $('#searchInput').value = '';
  renderMovies();
});

document.addEventListener('click', (event) => {
  const playBtn = event.target.closest('[data-play]');
  if (playBtn) {
    const movie = movies.find(m => m.videoId === playBtn.dataset.play);
    openMovie(movie);
  }

  const infoBtn = event.target.closest('[data-info]');
  if (infoBtn) {
    const movie = movies.find(m => m.title === infoBtn.dataset.info);
    openInfo(movie);
  }

  const closer = event.target.closest('[data-close]');
  if (closer?.dataset.close === 'player') closePlayer();
  if (closer?.dataset.close === 'info') closeInfo();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closePlayer();
    closeInfo();
  }
});

renderFilters();
renderMovies();
renderFavorites();
