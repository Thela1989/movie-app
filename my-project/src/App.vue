<template>
  <header>
    <router-link to="/">
      <h1><span>Movies</span>App</h1></router-link
    >
  </header>
  <main>
    <RouterView />
  </main>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: "Trebuchet MS", "Lucida Sans Unicode", "Lucida Grande",
    "Lucida Sans", Arial, sans-serif;
}
body {
  background-color: #1a3552;
}
a {
  text-decoration: none;
}
header {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px 16px;
  background-color: #4d6b8a;
  box-shadow: 0px 0px 6px rgba(0, 0, 0, 0.1);
}
h1 {
  color: #fff;

  font-size: 32px;
  span {
    color: #42b883;
  }
}
h2 {
  color: #fff;
  text-decoration: underline;
}

p {
  color: #fff;
  font-size: 16px;
  line-height: 1.5;
}
</style>
