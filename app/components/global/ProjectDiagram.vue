<script setup lang="ts">
import { animateFlow, flowChoices, updateChart } from "../../utils/diagramFlow";

const props = defineProps<{
  name: string;
  alt: string;
  labels?: Record<string, string[]>;
  inactive?: string[];
  resetting?: boolean;
}>();
const diagrams = import.meta.glob<string>("../../../public/images/work/*.svg", {
  eager: true,
  query: "?raw",
  import: "default",
});

const diagram = ref<HTMLElement>();
const ready = ref(false);
const choices = computed(() => flowChoices[props.name]);
const selected = ref(props.name === "sso-mcp" ? 1 : 0);
const choice = computed(() => choices.value?.[selected.value]);
const inactive = computed(() => choice.value?.inactive ?? props.inactive ?? []);
const description = computed(() =>
  props.name === "sso-mcp" && selected.value === 0
    ? "After sign-in, MCP allows reporting guides only. Redshift and HubSpot tools are unavailable."
    : props.alt,
);

function sync() {
  if (diagram.value)
    updateChart(diagram.value, inactive.value, props.labels ?? {});
}

watch(
  [choice, () => props.labels, () => props.inactive],
  ([, labels], [, previous]) => {
    sync();
    if (labels?.page?.[0] !== previous?.page?.[0]) play();
    else play(props.resetting ? "reset" : "change");
  },
  { flush: "post" },
);

function play(action: "full" | "reset" | "change" = "full") {
  const root = diagram.value;
  if (!root?.getAnimations) return;
  root
    .getAnimations({ subtree: true })
    .forEach((animation) => animation.cancel());
  if (!motion.matches) return;
  const chart = Array.from(root.querySelectorAll("svg")).find(
    (svg) => svg.clientWidth > 0,
  );
  if (chart) animateFlow(chart, props.name, action);
}

function replay() {
  play();
}

let observer: IntersectionObserver;
let motion: MediaQueryList;
onMounted(() => {
  motion = window.matchMedia(
    "screen and (prefers-reduced-motion: no-preference)",
  );
  motion.addEventListener("change", replay);
  sync();
  ready.value = true;
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry && entry.intersectionRatio >= 0.55) {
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
  motion.removeEventListener("change", replay);
});
</script>

<template>
  <figure class="flow">
    <div ref="diagram" class="diagram" role="img" :aria-label="description">
      <div
        v-for="suffix in ['', '-mobile']"
        :key="suffix"
        :class="suffix ? 'narrow' : 'wide'"
        v-html="diagrams[`../../../public/images/work/${name}${suffix}.svg`]"
      />
    </div>
    <div class="controls" :class="{ ready }">
      <slot name="controls" />
      <div
        v-if="choices"
        role="group"
        :aria-label="
          name === 'sso-mcp' ? 'Example staff access' : 'Choose a path'
        "
      >
        <button
          v-for="(option, index) in choices"
          :key="option.label"
          type="button"
          :aria-pressed="selected === index"
          @click="selected = index"
        >
          {{ option.label }}
        </button>
      </div>
      <button
        class="replay"
        type="button"
        aria-label="Replay flow"
        title="Replay flow"
        @click="replay"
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
    <figcaption v-if="choice?.result" aria-live="polite">
      {{ choice.result }}
    </figcaption>
    <slot />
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
  position: relative;
  flex-wrap: wrap;
  visibility: hidden;
  justify-content: space-between;
  padding: 0.25rem 0.6rem;
  border-top: 1px solid var(--rule);
}
figcaption {
  padding: 0.6rem 1.25rem 1rem;
  font-size: 1rem;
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
  .diagram :deep([data-id="selection"] text) {
    font-size: 16px;
  }
  .diagram :deep(.inactive path) {
    opacity: 0.4;
  }
  .diagram :deep(.inactive text) {
    fill: var(--muted);
  }
  .diagram :deep(.pele-node.inactive rect) {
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
@media (max-width: 620px) {
  .controls:has(.filters) .replay {
    position: absolute;
    right: 0.6rem;
    bottom: 0.5rem;
  }
  .controls:has(.search) {
    align-items: end;
  }
  .controls:has(.search) .replay {
    margin-bottom: 0.25rem;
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
  .replay {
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
