const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzN2MxMDBiNmQ2NWQxODJhMDY3N2NmMTIwYzI2OTRmZiIsIm5iZiI6MTc3OTk1MzI1NS4xNDYsInN1YiI6IjZhMTdlZTY3NDMzYTYwY2Y0YWYyNDlkOSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.YR_SA1U7zphd3zJM40AXY_8P9LXkbVNmazknqYe4hbw'
  }
};
let movies = [];

async function updateMovie() {
  try {
    const response = await fetch('https://api.themoviedb.org/3/movie/top_rated?language=en-US&page=1', options);
    const data = await response.json();
    
    movies = data.results;
    
    console.log("Film caricati con successo:", movies);

    changeHtml();

  } catch (err) {
    console.error("Errore durante il recupero dei film:", err);
  }
}
updateMovie();

function changeHtml() {
const moviesContainer = document.getElementById("moviesList");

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
updateMovie();