<template>
  <button :class="buttonClass" @click="handleClick">{{ label }}</button>
</template>

<script>
export default {
  props: {
    label: {
      // Texten på knappen
      type: String,
      required: true,
    },
    buttonClass: {
      // Klassen för att styla knappen
      type: String,
      default: "default-button",
    },
    handleClick: {
      // Funktionsprop som ska anropas vid klick
      type: Function,
      default: () => {},
    },
  },
};
</script>

<style scoped>
.default-button {
  padding: 10px;
  font-size: 16px;
  background-color: #42b883;
  color: white;
  border: none;
  cursor: pointer;
}

.default-button:hover {
  background-color: #496583;
}
</style>
