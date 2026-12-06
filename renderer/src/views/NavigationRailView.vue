<script setup lang="ts">
import {
  mdiBell,
  mdiBellOutline,
  mdiChartBox,
  mdiChartBoxOutline,
  mdiClipboardText,
  mdiClipboardTextOutline,
  mdiCog,
  mdiCogOutline,
  mdiFactory,
} from "@mdi/js";
import { RioIcon, RioNavigationRail, RioNavigationRailItem } from "@rio-m3e/vue";
import { ref } from "vue";

const expanded = ref(false);
const selected = ref("orders");

const items = [
  { value: "orders", label: "작업지시", icon: mdiClipboardTextOutline, activeIcon: mdiClipboardText },
  { value: "equipment", label: "설비", icon: mdiFactory },
  { value: "alarms", label: "알람", icon: mdiBellOutline, activeIcon: mdiBell, badge: 12 },
  { value: "reports", label: "리포트", icon: mdiChartBoxOutline, activeIcon: mdiChartBox, badge: true },
  { value: "settings", label: "설정", icon: mdiCogOutline, activeIcon: mdiCog },
];
</script>

<template>
  <div class="layout">
    <RioNavigationRail v-model="selected" v-model:expanded="expanded" menu label="주 메뉴">
      <RioNavigationRailItem
        v-for="item in items"
        :key="item.value"
        :value="item.value"
        :label="item.label"
        :badge="item.badge"
      >
        <RioIcon :icon="{ type: 'svg', path: item.icon }" />
        <template v-if="item.activeIcon" #active-icon>
          <RioIcon :icon="{ type: 'svg', path: item.activeIcon }" />
        </template>
      </RioNavigationRailItem>
    </RioNavigationRail>

    <main class="content">
      <h1 class="content__title">Navigation rail</h1>
      <p class="content__body">선택: {{ selected }} · 레일: {{ expanded ? "펼침" : "접힘" }}</p>
    </main>
  </div>
</template>

<style scoped>
/* The rail is a column of the layout, as high as the window; the content scrolls beside it. */
.layout {
  display: flex;
  height: 100%;
}

.content {
  flex: 1;
  min-width: 0;
  overflow: auto;
  padding: 24px;
}

.content__title {
  margin: 0 0 8px;
  font: var(--rio-typescale-headline-small);
  letter-spacing: var(--rio-typescale-headline-small-tracking);
}

.content__body {
  margin: 0;
  font: var(--rio-typescale-body-medium);
  letter-spacing: var(--rio-typescale-body-medium-tracking);
}
</style>
