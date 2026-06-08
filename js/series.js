const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzN2MxMDBiNmQ2NWQxODJhMDY3N2NmMTIwYzI2OTRmZiIsIm5iZiI6MTc3OTk1MzI1NS4xNDYsInN1YiI6IjZhMTdlZTY3NDMzYTYwY2Y0YWYyNDlkOSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.YR_SA1U7zphd3zJM40AXY_8P9LXkbVNmazknqYe4hbw'
  }
};

let series = [];

async function updateSeries() {
  try {
    const response = await fetch('https://api.themoviedb.org/3/tv/on_the_air?language=en-US&page=1', options);
    const data = await response.json();

    series = data.results;
    
    console.log("Serie caricate con successo:", series);

    changeSeriesHtml();

  } catch (err) {
    console.error("Errore durante il recupero delle serie:", err);
  }
}
updateSeries();

function changeSeriesHtml() {
const seriesContainer = document.getElementById("seriesList");

series.forEach(tv => {
    const seriesElement = document.createElement("div");

    seriesElement.classList.add("movie");

    seriesElement.innerHTML = `
        <p id="poster">
        <img src="https://image.tmdb.org/t/p/w500${tv.poster_path}" alt="${tv.original_name} Poster"> </p>
        <h2>${tv.original_name}</h2>
        <p><strong>Release Date: <br></strong> ${tv.first_air_date}</p>
        <p class="rating">⭐ ${tv.vote_average.toFixed(1)}</p>
    `;

    const overview = document.createElement("p");
      overview.textContent = tv.overview;
      overview.style.display = "none";

     const btn = document.createElement("button");
      btn.textContent = "Dettagli Serie";
      btn.classList.add("overview-btn");
      btn.onclick = () => {
        if (overview.style.display === "none") {
          overview.style.display = "block";
          btn.textContent = "Nascondi";
        } else {
          overview.style.display = "none";
          btn.textContent = "Dettagli Serie";
        }
      };

seriesElement.appendChild(btn);
seriesElement.appendChild(overview);

seriesContainer.appendChild(seriesElement);
});
}
updateSeries();