<!-- Flutter의 Scaffold 같은 코드임. -->
<!-- 여기에 기본 레이아웃과 호스트 컴포넌트를 잡고 router 코드에서 함수로 inject하게 쓰면 딱일 듯. -->
<!-- TODO: @/plugins/router.ts에서 scaffold 함수 짜고, 주석 영어로 번역해야 함 -->

<script setup lang="ts"></script>

<template>
  <div id="layout">
    <RouterView name="app-bar" />
    <RouterView name="navigation-rail" />

    <main class="layout-main">
      <RouterView />
      <RouterView name="fab" />
      <RouterView name="navigation-bar" />
    </main>
  </div>
</template>

<style></style>
