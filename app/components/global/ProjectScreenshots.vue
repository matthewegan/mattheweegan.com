<script setup lang="ts">
const props = defineProps<{
  views: { label: string; file: string; alt: string }[];
  mobileDefault?: string;
}>();

const choice = ref<string>();
const selected = computed(
  () =>
    props.views.find((view) => view.label === choice.value) ?? props.views[0],
);
const image = computed(() => `/images/work/${selected.value.file}`);

onMounted(() => {
  if (window.matchMedia("screen and (max-width: 600px)").matches) {
    choice.value = props.mobileDefault;
  }
});
</script>

<template>
  <figure id="screenshots">
    <div class="views" role="group" aria-label="Project screenshots">
      <button
        v-for="view in views"
        :key="view.file"
        type="button"
        :aria-pressed="selected.file === view.file"
        @click="choice = view.label"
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
