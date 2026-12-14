<script setup lang="ts">
const views = [
  {
    label: "Table",
    file: "widget-table",
    alt: "A schedule with filters above the table and a registration link for each session.",
  },
  {
    label: "Mobile",
    file: "widget-mobile",
    alt: "Hockey sessions on a phone, each with its own schedule and Register button.",
  },
  {
    label: "Search",
    file: "search-highlight",
    alt: "Search results with the word hockey highlighted in each matching row.",
  },
  {
    label: "Setup",
    file: "configurator",
    alt: "Editor controls for choosing columns, filters and the sports a page lists.",
  },
];
const selected = ref(views[0]);
onMounted(() => {
  if (window.matchMedia("screen and (max-width: 600px)").matches) {
    selected.value = views[1];
  }
});
const image = computed(() => `/images/work/${selected.value.file}.webp`);
</script>

<template>
  <figure id="screenshots">
    <div class="views" role="group" aria-label="Widget screenshots">
      <button
        v-for="view in views"
        :key="view.file"
        type="button"
        :aria-pressed="selected.file === view.file"
        @click="selected = view"
      >
        {{ view.label }}
      </button>
    </div>
    <a :href="image" aria-live="polite">
      <img :src="image" :alt="selected.alt" />
      <span>View full size</span>
    </a>
  </figure>
</template>

<style scoped>
.views {
  display: flex;
  gap: 0.2rem;
  margin-bottom: 0.85rem;
}
button {
  flex: 1;
  min-height: 44px;
  border-bottom: 2px solid var(--rule);
  font-size: 0.94rem;
  font-weight: 600;
  cursor: pointer;
}
button:hover {
  color: var(--red);
}
button[aria-pressed="true"] {
  background: var(--ink);
  color: var(--paper);
  border-color: var(--ink);
}
figure a {
  display: block;
  text-align: right;
  font-size: 0.95rem;
}
figure img {
  width: 100%;
  max-height: min(60vh, 32rem);
  object-fit: contain;
  margin: 0 auto 0.5rem;
}
@media print {
  figure img {
    max-height: 14rem;
  }
  .views,
  span {
    display: none;
  }
}
</style>
