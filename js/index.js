//import movies from "./movies.json" with { type: "json" };
const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzN2MxMDBiNmQ2NWQxODJhMDY3N2NmMTIwYzI2OTRmZiIsIm5iZiI6MTc3OTk1MzI1NS4xNDYsInN1YiI6IjZhMTdlZTY3NDMzYTYwY2Y0YWYyNDlkOSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.YR_SA1U7zphd3zJM40AXY_8P9LXkbVNmazknqYe4hbw'
  }
};

let movies = [];
let series = [];

//funzione per recuperare i film in tendenza e aggiornarli nella pagina
async function updateMovie() {
  try {
    const response = await fetch('https://api.themoviedb.org/3/trending/movie/day?language=en-US', options)
    const data = await response.json();

    movies = data.results;
    
    console.log("Film caricati con successo:", movies);

    changeHtml();

  } catch (err) {
    console.error("Errore durante il recupero dei film:", err);
  }
}
updateMovie();

//funzione per recuperare le serie TV in tendenza e aggiornarle nella pagina
async function updateSeries() {
  try {
    const response = await fetch('https://api.themoviedb.org/3/trending/tv/day?language=en-US',
      options
    );

    const data = await response.json();

    series = data.results;

    console.log("Serie caricate con successo:", series);

    changeSeriesHtml();

  } catch (err) {
    console.error("Errore durante il recupero delle serie:", err);
  }
}

updateSeries();

//funzione per aggiornare la sezione dei film in tendenza

function changeHtml() {
const moviesContainer = document.getElementById("moviesList");

moviesContainer.innerHTML = "";
movies.forEach(movie => {
    const movieElement = document.createElement("div");

    movieElement.classList.add("movie");

    movieElement.innerHTML = `
        <p id="poster"><img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.original_title} Poster"></p>
        <h2>${movie.original_title}</h2>
        <p><strong>Release Date: <br></strong> ${movie.release_date}</p>
        <p class="rating">⭐ ${movie.vote_average.toFixed(1)}</p>
    `;

    const overview = document.createElement("p");
      overview.textContent = movie.overview;
      overview.style.display = "none";

     const btn = document.createElement("button");
      btn.textContent = "Dettagli Film";
      btn.classList.add("overview-btn");
      btn.onclick = () => {
        if (overview.style.display === "none") {
          overview.style.display = "block";
          btn.textContent = "Nascondi";
        } else {
          overview.style.display = "none";
          btn.textContent = "Dettagli Film";
        }
      };

movieElement.appendChild(btn);
movieElement.appendChild(overview);

moviesContainer.appendChild(movieElement);
});
}

//funzione per aggiornare la sezione delle serie TV in tendenza
function changeSeriesHtml() {

  const seriesContainer = document.getElementById("seriesList");

  seriesContainer.innerHTML = "";
  series.forEach(tv => {

    const tvElement = document.createElement("div");

    tvElement.classList.add("movie");

    tvElement.innerHTML = `
      <p id="poster">
        <img src="https://image.tmdb.org/t/p/w500${tv.poster_path}"
             alt="${tv.name} Poster">
      </p>

      <h2>${tv.name}</h2>

      <p>
        <strong>First Air Date:<br></strong>
        ${tv.first_air_date}
      </p>

      <p class="rating">
        ⭐ ${tv.vote_average.toFixed(1)}
      </p>
    `;

    const overview = document.createElement("p");
    overview.textContent = tv.overview;
    overview.style.display = "none";

    const btn = document.createElement("button");
    btn.classList.add("overview-btn");
    btn.textContent = "Dettagli Serie";

    btn.onclick = () => {
      if (overview.style.display === "none") {
        overview.style.display = "block";
        btn.textContent = "Nascondi";
      } else {
        overview.style.display = "none";
        btn.textContent = "Dettagli Serie";
      }
    };

    tvElement.appendChild(btn);
    tvElement.appendChild(overview);

    seriesContainer.appendChild(tvElement);
  });
}
updateMovie();
updateSeries();