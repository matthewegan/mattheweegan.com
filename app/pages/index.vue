<script setup lang="ts">
const title = "Matt Egan | Software architect";
const description =
  "Selected work in AI tools, identity and software review by Matt Egan, senior software architect at The St. James.";
useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: "profile",
});
useHead({
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Matthew Egan",
        jobTitle: "Senior Software Architect",
        url: "https://mattheweegan.com",
        email: "matt@mattheweegan.com",
        sameAs: [
          "https://github.com/matthewegan",
          "https://linkedin.com/in/matthew-egan-2a1b369",
        ],
      }),
    },
  ],
});
</script>

<template>
  <main id="main-content">
    <section class="cover" aria-labelledby="intro">
      <div class="cover-copy">
        <p class="byline">Senior software architect</p>
        <h1 id="intro">Matt Egan</h1>
        <dl class="intro">
          <dt>How it started</dt>
          <dd>
            The company that hired me as a field tech gave me my first developer
            job. Back then, that meant writing reports and web tools for local
            governments.
          </dd>
          <dt>How it’s going</dt>
          <dd>
            Working with AI leaves room to try a second idea while the first one
            is still fresh. With both versions running, it’s easier to see which
            one feels better to use and which one I’d want to maintain a year
            from now.
          </dd>
        </dl>
        <a class="button" href="#selected-work">See selected work</a>
      </div>
      <div class="cover-art">
        <img
          src="/images/combination-square.webp"
          alt="A midcentury print of a combination square and carpenter’s pencil."
          width="1120"
          height="840"
          fetchpriority="high"
        />
      </div>
    </section>
    <section
      id="selected-work"
      class="work-section"
      aria-labelledby="work-heading"
    >
      <div class="section-head">
        <h2 id="work-heading">Selected work</h2>
        <NuxtLink to="/work">All projects</NuxtLink>
      </div>
      <ProjectList featured />
    </section>
    <section class="offclock">
      <h2>Outside work</h2>
      <p>
        A good weekend has some art time with my kid and a game to watch. Around
        the house, I’m usually fixing something or tinkering with AI.
      </p>
    </section>
  </main>
</template>
