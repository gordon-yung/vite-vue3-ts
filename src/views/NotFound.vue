<template>
  <div class="no-page">
    <div title="404">404</div>
    <p :class="$content.text">Page Not Found</p>
  </div>
</template>

<script setup lang="ts">
import $content from "../styles/common.module.scss";
</script>

<style scoped lang="scss">
.no-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: 0;
  height: 100vh;
  background-color: #242424;
  max-width: 1940px;
}
div {
  display: flex;
  color: #fff;
  font-size: 96px;
  font-family: "Fira Mono", monospace;
  letter-spacing: -7px;
  &::before,
  &::before {
    clip-path: polygon(
      0 0,
      var.$pct100 0,
      var.$pct100 var.$pct33,
      0 var.$pct33
    );
  }
  &::after {
    clip-path: polygon(
      0 var.$pct67,
      var.$pct100 var.$pct67,
      var.$pct100 var.$pct100,
      0 var.$pct100
    );
  }
}
</style>
