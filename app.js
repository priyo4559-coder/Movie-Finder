
const searchInput = document.querySelector("#searchInput");
const searchBtn = document.querySelector("#searchBtn");

const movieName = document.querySelector(".movie-info h2");
const poster = document.querySelector("#poster");

const rating = document.querySelectorAll(".movie-info p")[0];
const year = document.querySelectorAll(".movie-info p")[1];
const genre = document.querySelectorAll(".movie-info p")[2];
const language = document.querySelectorAll(".movie-info p")[3];
const runtime = document.querySelectorAll(".movie-info p")[4];
const plot = document.querySelector(".plot");

const API_KEY = "ac6c530d";

const suggestions = document.querySelector("#suggestions");

searchBtn.addEventListener("click", async () => {
    const movie = searchInput.value.trim();

    if (movie === "") {
        alert("Please enter a movie name");
        return;
    }

    const url = `https://www.omdbapi.com/?apikey=${API_KEY}&t=${movie}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.Response === "False") {
        alert("Movie not found!");
        return;
    }

    movieName.innerText = data.Title;
    poster.src = data.Poster;
    rating.innerHTML = `<i class="fa-solid fa-star rating"></i> Rating : ${data.imdbRating}`;
    year.innerHTML = `<i class="fa-solid fa-calendar year"></i> Year : ${data.Year}`;
    genre.innerHTML = `<i class="fa-solid fa-masks-theater genre"></i> Genre : ${data.Genre}`;
    language.innerHTML = `<i class="fa-solid fa-language language"></i> Language : ${data.Language}`;
    runtime.innerHTML = `<i class="fa-solid fa-clock runtime"></i> Runtime : ${data.Runtime}`;
    plot.innerText = data.Plot;
});

searchInput.addEventListener("input", async () => {

    const movie = searchInput.value.trim();

    if (movie.length < 2) {
        suggestions.innerHTML = "";
        return;
    }

    const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${movie}`);
    const data = await response.json();

    suggestions.innerHTML = "";

    if (data.Search) {

        data.Search.forEach((item) => {

            const div = document.createElement("div");
            div.classList.add("suggestion");

            div.innerText = item.Title;

            div.addEventListener("click", () => {

                searchInput.value = item.Title;
                suggestions.innerHTML = "";

                searchBtn.click();

            });

            suggestions.appendChild(div);

        });

    }

});