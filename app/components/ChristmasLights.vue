<script setup lang="ts">
const december = ref(false);
onMounted(() => {
  december.value = new Date().getMonth() === 11;
});

const bulbs = [
  { x: 22, y: 4.7, tilt: 12, color: "#b93826" },
  { x: 66, y: 11.3, tilt: 6, color: "#24705a" },
  { x: 110, y: 13.5, tilt: 0, color: "#e9ad33" },
  { x: 154, y: 11.3, tilt: -6, color: "#b93826" },
  { x: 198, y: 4.7, tilt: -12, color: "#24705a" },
];
</script>

<template>
  <svg
    v-if="december"
    class="lights"
    viewBox="0 0 220 34"
    aria-hidden="true"
    focusable="false"
  >
    <path
      d="M1 0 Q110 27 219 0"
      stroke="currentColor"
      stroke-width="2"
      fill="none"
    />
    <g
      v-for="(bulb, i) in bulbs"
      :key="bulb.x"
      :transform="`translate(${bulb.x} ${bulb.y}) rotate(${bulb.tilt})`"
    >
      <path
        class="glass"
        :style="{ animationDelay: `${700 + i * 240}ms` }"
        :fill="bulb.color"
        d="M-3 4 C-8 9 -4 18 0 19 C4 18 8 9 3 4Z"
      />
      <path d="M-4 -1h8v5h-8z" fill="currentColor" />
      <path
        d="M-2 7q-1 2 0 5"
        fill="none"
        stroke="#fff7d7"
        stroke-width="1.5"
        stroke-linecap="round"
      />
    </g>
  </svg>
</template>

<style scoped>
.lights {
  position: absolute;
  right: 0;
  top: 0;
  width: clamp(7.5rem, 18vw, 16rem);
  pointer-events: none;
}
@media screen and (prefers-reduced-motion: no-preference) {
  .glass {
    animation: twinkle 1.2s ease-in-out;
  }
  @keyframes twinkle {
    45% {
      filter: brightness(1.5) drop-shadow(0 0 4px #e9ad33);
    }
  }
}
@media print {
  .lights {
    display: none;
  }
}
</style>
