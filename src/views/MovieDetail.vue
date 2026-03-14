<template>
  <RouterLink to="/"><button>Back</button></RouterLink>
  <div class="movie-detail">
    <h2>{{ movie.Title }}</h2>
    <p>{{ movie.Plot }}</p>
    <img :src="movie.Poster" alt="Movie poster" />
  </div>
  <RouterView />
</template>

<script>
import { onBeforeMount, ref } from "vue";
import { RouterView, useRoute } from "vue-router";
import { RouterLink } from "vue-router";

export default {
  RouterLink,
  RouterView,
  setup() {
    const route = useRoute();
    const movie = ref({});

    onBeforeMount(() => {
      fetch(
        `https://www.omdbapi.com/?apikey=94a4025e&i=${route.params.id}&plot=full`
      )
        .then(response => response.json())
        .then(data => {
          console.log(data);
          movie.value = data;
        });
    });

    return {
      movie,
    };
  },
};
</script>
<style>
.movie-detail {
  padding: 16px;

  h2 {
    color: #fff;
    font-family: 28px;
    font-weight: 600;
    margin-bottom: 16px;
  }
  .featured-img {
    display: block;
    max-width: 200px;
    margin-bottom: 16px;
  }
}
</style>
