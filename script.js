const apiKey = '52ff65250d57bffc9b2d704b89d374ac';
const apiUrl = `https://api.themoviedb.org/3/movie/now_playing?api_key=${apiKey}&language=ko-KR&page=1`;
const imageBase = 'https://image.tmdb.org/t/p/w500';

const movieGrid = document.getElementById('movieGrid');
const errorMessage = document.getElementById('errorMessage');

async function fetchNowPlaying() {
  try {
    const response = await fetch(apiUrl);
    if (!response.ok) {
      throw new Error('영화 데이터를 불러오지 못했습니다.');
    }

    const data = await response.json();
    renderMovies(data.results);
  } catch (error) {
    console.error(error);
    errorMessage.textContent = '데이터 로드 중 문제가 발생했습니다. 다시 시도해주세요.';
  }
}

function renderMovies(movies) {
  if (!movies || movies.length === 0) {
    errorMessage.textContent = '현재 상영 중인 영화가 없습니다.';
    return;
  }

  movieGrid.innerHTML = movies
    .map((movie) => {
      const poster = movie.poster_path ? `${imageBase}${movie.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Image';
      const releaseDate = movie.release_date ? new Date(movie.release_date).toLocaleDateString('ko-KR') : '개봉일 미정';
      return `
      <article class="movie-card">
        <img src="${poster}" alt="${movie.title} 포스터" loading="lazy" />
        <div class="movie-info">
          <h3 class="movie-title">${movie.title}</h3>
          <div class="movie-release">개봉일: ${releaseDate}</div>
          <div class="movie-vote">평점: ${movie.vote_average.toFixed(1)} / 10</div>
        </div>
      </article>`;
    })
    .join('');
}

fetchNowPlaying();
