<script setup lang="ts">
import { animateFlow } from "../../utils/diagramFlow";

const props = defineProps<{ name: string; alt: string }>();
const diagrams = import.meta.glob<string>("../../../public/images/work/*.svg", {
  eager: true,
  query: "?raw",
  import: "default",
});

const diagram = ref<HTMLElement>();
const ready = ref(false);
const live = ref(true);
const isAccess = computed(() => props.name === "sso-mcp");
const description = computed(() =>
  isAccess.value && !live.value
    ? "After sign-in, MCP allows reporting guides only. Redshift and HubSpot tools are unavailable."
    : props.alt,
);

function play() {
  const root = diagram.value;
  if (!root?.getAnimations) return;
  root
    .getAnimations({ subtree: true })
    .forEach((animation) => animation.cancel());
  if (!motion.matches) return;
  const chart = Array.from(root.querySelectorAll("svg")).find(
    (svg) => svg.clientWidth > 0,
  );
  if (chart) animateFlow(chart, props.name, live.value);
}

let observer: IntersectionObserver;
let motion: MediaQueryList;
onMounted(() => {
  motion = window.matchMedia(
    "screen and (prefers-reduced-motion: no-preference)",
  );
  motion.addEventListener("change", play);
  ready.value = true;
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.intersectionRatio >= 0.55) {
        observer.disconnect();
        play();
      }
    },
    { threshold: 0.55 },
  );
  observer.observe(diagram.value!);
});
onBeforeUnmount(() => {
  observer.disconnect();
  motion.removeEventListener("change", play);
});
</script>

<template>
  <figure class="flow" :class="{ restricted: isAccess && !live }">
    <div ref="diagram" class="diagram" role="img" :aria-label="description">
      <div
        v-for="suffix in ['', '-mobile']"
        :key="suffix"
        :class="suffix ? 'narrow' : 'wide'"
        v-html="diagrams[`../../../public/images/work/${name}${suffix}.svg`]"
      />
    </div>
    <div class="controls" :class="{ ready }">
      <div v-if="isAccess" role="group" aria-label="Example staff access">
        <button
          v-for="access in [false, true]"
          :key="String(access)"
          type="button"
          :aria-pressed="live === access"
          @click="
            live = access;
            play();
          "
        >
          {{ access ? "Guides + live data" : "Guides only" }}
        </button>
      </div>
      <button
        class="replay"
        type="button"
        aria-label="Replay flow"
        title="Replay flow"
        @click="play"
      >
        <svg
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          aria-hidden="true"
        >
          <path d="M3 4v6h6M3.5 10a9 9 0 1 1 1 6" />
        </svg>
        <span>Replay</span>
      </button>
    </div>
  </figure>
</template>

<style scoped>
.flow {
  background: #e6ece6;
  break-inside: avoid;
}
.diagram {
  display: grid;
  place-items: center;
  grid-template-columns: minmax(0, 1fr);
  padding: 1.5rem 0.5rem;
}
.diagram > div {
  max-width: 100%;
}
.narrow {
  display: none;
}
.controls,
[role="group"],
button {
  display: flex;
  align-items: center;
}
.controls {
  visibility: hidden;
  justify-content: space-between;
  padding: 0.25rem 0.6rem;
  border-top: 1px solid var(--rule);
}
.ready {
  visibility: visible;
}
button {
  min-height: 44px;
  font-size: 0.9rem;
  font-weight: 600;
  padding: 0 0.65rem;
  cursor: pointer;
}
button:hover {
  color: var(--red);
}
button[aria-pressed="true"] {
  background: var(--ink);
  color: var(--paper);
}
.replay {
  margin-left: auto;
  gap: 0.4rem;
  justify-content: center;
  min-width: 44px;
}
@media screen {
  .restricted :deep([data-id="L_mcp_tools_0"] path) {
    opacity: 0.4;
  }
  .restricted :deep([data-id="tools"] text),
  .restricted :deep([data-id="L_mcp_tools_0"] text) {
    fill: var(--muted);
  }
  .restricted :deep([data-id="tools"] rect) {
    fill: none;
    stroke: var(--muted);
    stroke-dasharray: 4 3;
  }
}
@media screen and (max-width: 840px) {
  .wide {
    display: none;
  }
  .narrow {
    display: block;
  }
}
@media (max-width: 480px) {
  .controls {
    padding: 0.25rem;
  }
  button {
    padding: 0 0.45rem;
    font-size: 0.84rem;
  }
  .replay span {
    display: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .replay,
  .controls:not(:has([role="group"])) {
    display: none;
  }
}
@media print {
  .controls {
    display: none;
  }
  .diagram {
    padding: 0;
  }
}
</style>
