<script setup lang="ts">
const { data: services } = await useAsyncData("services", () =>
  queryCollection("content").path("/services").first(),
);
if (!services.value)
  throw createError({ statusCode: 404, statusMessage: "Services not found" });
const title = `${services.value.title} | Matt Egan`;
useSeoMeta({
  title,
  description: services.value.description,
  ogTitle: title,
  ogDescription: services.value.description,
});
</script>

<template>
  <main id="main-content" class="article-page">
    <ContentRenderer v-if="services" :value="services" class="prose" />
  </main>
</template>
