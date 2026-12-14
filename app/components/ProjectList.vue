<script setup lang="ts">
const props = defineProps<{ featured?: boolean }>();
const { data: projects } = await useAsyncData("portfolio-projects", () =>
  queryCollection("content")
    .where("path", "LIKE", "/work/%")
    .order("position", "ASC")
    .select("path", "title", "category", "description")
    .all(),
);
const visible = computed(() =>
  props.featured ? projects.value?.slice(0, 3) : projects.value,
);
</script>

<template>
  <ul class="project-list">
    <li v-for="project in visible" :key="project.path">
      <NuxtLink :to="project.path">
        <span class="project-kind">{{ project.category }}</span>
        <component :is="featured ? 'h3' : 'h2'" class="project-title">{{
          project.title
        }}</component>
        <p>{{ project.description }}</p>
        <svg
          class="read-link"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            d="M2 12h19m-8-8 8 8-8 8"
            stroke="currentColor"
            stroke-width="2.25"
            fill="none"
          />
        </svg>
      </NuxtLink>
    </li>
  </ul>
</template>
