<script setup lang="ts">
import { RioSnackbarHost } from "@rio-m3e/vue";
</script>

<template>
  <RioSnackbarHost>
    <RouterView />
  </RioSnackbarHost>
</template>

<style>
/* The window is the app: the views lay themselves out inside it on the theme's surface. */
html,
body {
  height: 100%;
  margin: 0;
}

body {
  background: var(--rio-color-surface);
  color: var(--rio-color-on-surface);
  font: var(--rio-typescale-body-large);
  letter-spacing: var(--rio-typescale-body-large-tracking);
}

#app {
  height: 100%;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}
</style>
