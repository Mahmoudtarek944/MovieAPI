const myAPI =
  "https://api.themoviedb.org/3/discover/movie?api_key=16b9195867d2acda327e1df448c27647&language=en-US&sort_by=popularity.desc&page=1";
// https:image.tmdb.org/t/p/original/wwemzKWzjKYJFfCeiB57q3r4Bcm.png
let myRow = document.querySelector(".myRow");
fetch(myAPI)
  .then((res) => res.json())
  .then((data) => {
    let movies = data.results; // array of data
    console.log(movies);
    movies.forEach((movie) => {
      //   console.log(movie);
      let dataRow = `
        <div class="col-12 col-sm-6 col-md-4 col-lg-3">
            <div class="card myCard">
                <img src="https://image.tmdb.org/t/p/original${movie.poster_path}" class="card-img-top rounded-2 myImg" />
            <div class="card-body text-center ">
                <h3 class="card-text cardText">
                    ${movie.title}
                </h3>
                <h5 class = "text-primary cardText">
                    Vote Average : ${movie.vote_average}
                </h5>
            </div>
            </div>
        </div>`;
      //   console.log(dataRow);
      myRow.innerHTML += dataRow;
      //   console.log(row);
    });
  });
