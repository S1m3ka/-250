// ----- Данные фильмов (15 штук для примера) -----
const moviesData = [
  { title: "Побег из Шоушенка", year: 1994, rating: 9.3, poster: "https://via.placeholder.com/300x450?text=Shawshank" },
  { title: "Крёстный отец", year: 1972, rating: 9.2, poster: "https://via.placeholder.com/300x450?text=Godfather" },
  { title: "Тёмный рыцарь", year: 2008, rating: 9.0, poster: "https://via.placeholder.com/300x450?text=Dark+Knight" },
  { title: "Криминальное чтиво", year: 1994, rating: 8.9, poster: "https://via.placeholder.com/300x450?text=Pulp+Fiction" },
  { title: "Властелин колец: Возвращение короля", year: 2003, rating: 8.9, poster: "https://via.placeholder.com/300x450?text=LOTR+Return" },
  { title: "Форрест Гамп", year: 1994, rating: 8.8, poster: "https://via.placeholder.com/300x450?text=Forrest+Gump" },
  { title: "Начало", year: 2010, rating: 8.8, poster: "https://via.placeholder.com/300x450?text=Inception" },
  { title: "Матрица", year: 1999, rating: 8.7, poster: "https://via.placeholder.com/300x450?text=Matrix" },
  { title: "Бойцовский клуб", year: 1999, rating: 8.8, poster: "https://via.placeholder.com/300x450?text=Fight+Club" },
  { title: "Хороший, плохой, злой", year: 1966, rating: 8.9, poster: "https://via.placeholder.com/300x450?text=Good+Bad+Ugly" },
  { title: "Список Шиндлера", year: 1993, rating: 8.9, poster: "https://via.placeholder.com/300x450?text=Schindler" },
  { title: "Интерстеллар", year: 2014, rating: 8.6, poster: "https://via.placeholder.com/300x450?text=Interstellar" },
  { title: "Гладиатор", year: 2000, rating: 8.5, poster: "https://via.placeholder.com/300x450?text=Gladiator" },
  { title: "Зелёная книга", year: 2018, rating: 8.2, poster: "https://via.placeholder.com/300x450?text=Green+Book" },
  { title: "Джокер", year: 2019, rating: 8.4, poster: "https://via.placeholder.com/300x450?text=Joker" }
];

let currentCount = 6;        // сколько карточек показываем
const moviesGrid = document.getElementById('moviesGrid');
const loadMoreBtn = document.getElementById('loadMoreBtn');

// Функция отрисовки карточек
function renderMovies() {
  moviesGrid.innerHTML = '';
  const toShow = moviesData.slice(0, currentCount);
  toShow.forEach(movie => {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.innerHTML = `
      <img class="movie-card__poster" src="${movie.poster}" alt="${movie.title}">
      <div class="movie-card__info">
        <h3 class="movie-card__title">${movie.title}</h3>
        <div class="movie-card__year">${movie.year}</div>
        <span class="movie-card__rating">⭐ ${movie.rating}</span>
      </div>
    `;
    moviesGrid.appendChild(card);
  });
  // Скрыть кнопку, если все фильмы показаны
  if (currentCount >= moviesData.length) {
    loadMoreBtn.style.display = 'none';
  } else {
    loadMoreBtn.style.display = 'inline-block';
  }
}

// Кнопка "Показать ещё"
loadMoreBtn.addEventListener('click', () => {
  currentCount += 6;
  if (currentCount > moviesData.length) currentCount = moviesData.length;
  renderMovies();
});

// ----- Тёмная тема с localStorage -----
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  document.body.classList.add('dark');
  themeToggle.textContent = '☀️';
} else {
  themeToggle.textContent = '🌙';
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  themeToggle.textContent = isDark ? '☀️' : '🌙';
});

// ----- Форма обратной связи (валидация + console.log)-----
const form = document.getElementById('feedbackForm');
const formMessageDiv = document.getElementById('formMessage');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  // Валидация email
  const emailPattern = /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/;
  if (!emailPattern.test(email)) {
    formMessageDiv.textContent = '❌ Пожалуйста, введите корректный email.';
    formMessageDiv.style.color = 'red';
    return;
  }

  // Вывод в консоль
  console.log('=== Отправка формы обратной связи ===');
  console.log('Имя:', name);
  console.log('Email:', email);
  console.log('Сообщение:', message);
  console.log('====================================');

  formMessageDiv.textContent = '✅ Спасибо! Ваше сообщение отправлено (в консоль).';
  formMessageDiv.style.color = 'green';
  form.reset();

  // Через 3 секунды убрать сообщение
  setTimeout(() => {
    formMessageDiv.textContent = '';
  }, 3000);
});

// Инициализация
renderMovies();