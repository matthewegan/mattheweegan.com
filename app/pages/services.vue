<script setup lang="ts">
const { data: services, error } = await useFetch("/api/pages/services");
if (error.value) throw error.value;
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
  <main id="main-content" class="article-page services">
    <ContentRenderer v-if="services" :value="services" class="prose" />
  </main>
</template>
