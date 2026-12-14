<script setup lang="ts">
defineProps<{ name: string; alt: string }>();
</script>

<template>
  <picture class="diagram">
    <source
      media="screen and (max-width: 840px)"
      :srcset="`/images/work/${name}-mobile.svg`"
    />
    <img :src="`/images/work/${name}.svg`" :alt="alt" />
  </picture>
</template>

<style scoped>
.diagram {
  display: grid;
  place-items: center;
  padding: 1.5rem 0.5rem;
  background: #e6ece6;
  break-inside: avoid;
}
.diagram img {
  margin: 0;
  max-width: 100%;
}
@media print {
  .diagram {
    padding: 0;
  }
}
</style>
