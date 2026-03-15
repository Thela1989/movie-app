<script>
import { ref } from "vue";
import { RouterLink, RouterView } from "vue-router";
import ButtonComponent from "../components/ButtonComponent.vue";

export default {
  RouterLink,
  RouterView,
  components: {
    ButtonComponent,
  },
  methods: {
    handleButtonClick() {},
  },
  setup() {
    const search = ref("");
    const movies = ref([]);
    //const apikey = "94a4025e";//

    const SearchMovies = () => {
      if (search.value != "") {
        fetch(`https://www.omdbapi.com/?apikey=94a4025e&s=${search.value}`)
          .then((response) => response.json())
          .then((data) => {
            movies.value = data.Search;
            search.value = "";
          });
      }
    };
    return { search, movies, SearchMovies };
  },
};
</script>

<template>
  <div class="home">
    <div class="feature-card">
      <Router-link to="/movie/tt2527338">
        <img
          src="https://m.media-amazon.com/images/M/MV5BODg5ZTNmMTUtYThlNy00NjljLWE0MGUtYmQ1NDg4NWU5MjQ1XkEyXkFqcGc@._V1_.jpg"
          alt="Mufasa: Lion king"
          class="feature-img"
        />
        <div class="details">
          <h3>'Star Wars: Episode IX - The Rise of Skywalker'</h3>
        </div>
      </Router-link>
    </div>
    <form @submit.prevent="SearchMovies()" class="search-box">
      <input type="text" placeholder="What are you locking?" v-model="search" />
      <input type="submit" value="search" />
    </form>
    <div class="movies-list" v-if="movies.length">
      <div class="movie" v-for="movie in movies" :key="movie.imdbID">
        <RouterLink :to="'/movie/' + movie.imdbID" class="movie-link"
          ><div class="product-image">
            <img :src="movie.Poster" alt="Movie Poster" />
            <div class="type">{{ movie.Type }}</div>
          </div>
          <div class="detail">
            <p class="year">{{ movie.Year }}</p>
            <h3>{{ movie.Title }}</h3>
            <div>
              <ButtonComponent
                label="See more"
                :buttonClass="'primary-button'"
                :handleButtonClick="handleButtonClick"
              />
            </div>
          </div>
        </RouterLink>
      </div>
    </div>
  </div>
  <RouterView />
</template>
<style>
.home {
  .feature-card {
    position: relative;

    .feature-img {
      display: block;
      width: 100%;
      height: auto;
      aspect-ratio: 16 / 9;
      min-height: 260px;
      max-height: 70vh;
      object-fit: cover;
      object-position: center;

      position: relative;
      z-index: 0;
    }
    .details {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: rgba(0, 0, 0, 0.6);
      color: #fff;
    }
    h3 {
      color: #fff;
      margin-top: 16px;
    }
    p {
      color: #fff;
      font-size: 16px;
      margin: 8px;
    }
  }
  .search-box {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 16px;

    input {
      display: block;
      appearance: none;
      border: none;
      outline: none;
      background: none;

      &[type="text"] {
        width: 100%;
        color: #fff;
        background-color: #496583;
        font-size: 20px;
        padding: 10px 16px;
        border-radius: 8px;
        margin-bottom: 15px;
        transition: 0.4s;

        &::placeholder {
          color: #f3f3f3;
        }
        &:focus {
          box-shadow: 0px 3px 6px rgba(0, 0, 0, 0.2);
        }
      }
      &[type="submit"] {
        width: 100%;
        max-width: 300px;
        background-color: #42b883;
        padding: 16px;
        border-radius: 8px;
        color: #fff;
        font-size: 20px;
        text-transform: uppercase;
        transition: 0.4s;

        &:active {
          background-color: #496583;
        }
      }
    }
  }
  .movies-list {
    display: flex;
    flex-wrap: wrap;
    margin: 0px 8px;

    .movie {
      max-width: 50%;
      flex: 1 1 50%;
      padding: 16px 8px;

      .movie-link {
        display: flex;
        flex-direction: column;
        height: 100%;

        .product-image {
          position: relative;
          display: block;

          img {
            display: block;
            width: 100%;
            height: 275px;
            object-fit: cover;
          }
          .type {
            position: absolute;
            padding: 8px 16px;
            background-color: #42b883;
            color: #fff;
            bottom: 16px;
            left: 0px;
            text-transform: capitalize;
          }
        }
        .detail {
          background-color: #496583;
          color: #fff;
          padding: 16px 8px;
          flex: 1 1 100%;
          border-radius: 0px 0px 8px 8px;

          .year {
            color: #aaa;
            font-size: 14px;
          }
          h3 {
            color: #fff;
            font-weight: 600;
            font-size: 18px;
          }
        }
      }
    }
  }
}

button {
  background-color: #000000;
  color: #f3f3f3;
}
</style>
