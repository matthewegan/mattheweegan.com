<script setup lang="ts">
const props = defineProps<{
  views: { label: string; file: string; alt: string; detail?: boolean }[];
  mobileDefault?: string;
}>();

const mobile = computed(() =>
  props.views.find((view) => view.label === props.mobileDefault),
);
const choice = ref<string>();
const narrow = ref(false);
const selected = computed(
  () =>
    props.views.find((view) => view.label === choice.value) ??
    (narrow.value && mobile.value ? mobile.value : props.views[0]!),
);
const image = computed(() => `/images/work/${selected.value.file}`);

onMounted(() => {
  if (!mobile.value) return;
  const media = window.matchMedia("screen and (max-width: 600px)");
  const sync = () => {
    narrow.value = media.matches;
  };
  sync();
  media.addEventListener("change", sync);
  onBeforeUnmount(() => media.removeEventListener("change", sync));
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
      <picture>
        <source
          v-if="!choice && mobile"
          media="screen and (max-width: 600px)"
          :srcset="`/images/work/${mobile.file}`"
        />
        <img
          :src="image"
          :alt="selected.alt"
          :class="{ detail: selected.detail }"
        />
      </picture>
      <span>View full size</span>
    </a>
  </figure>
</template>

<style scoped>
.views {
  display: flex;
  gap: 0.2rem;
  margin-bottom: 0.5rem;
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
picture {
  display: block;
  background: var(--wash);
  height: min(56svh, 32rem);
  margin-bottom: 0.5rem;
}
picture img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  margin: 0;
}
@media screen {
  .detail {
    object-fit: cover;
    object-position: center 55%;
  }
}
@media print {
  picture {
    height: 14rem;
  }
  .views,
  span {
    display: none;
  }
}
</style>
