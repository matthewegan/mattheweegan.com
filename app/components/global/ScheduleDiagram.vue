<script setup lang="ts">
import { matchSessions, sessions } from "../../utils/schedule";

const props = defineProps<{ name: string; alt: string }>();
const filters = computed(() => props.name === "filter-architecture");
const pipeline = computed(() => props.name === "data-pipeline");

const sport = ref("Soccer");
const age = ref<number | undefined>(8);
const season = ref("Spring");
const query = ref("skills");
const day = ref("");
const sort = ref("name");
const cards = ref(false);

const page = computed(() => matchSessions({ sport: sport.value }));
const ages = computed(() => [...new Set(page.value.map((row) => row.age))]);
const seasons = computed(() => [
  ...new Set(page.value.map((row) => row.season)),
]);
const sports = [...new Set(sessions.map((row) => row.sport))];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].filter((day) =>
  sessions.some((session) => session.day === day),
);

function reset() {
  age.value = undefined;
  season.value = "";
}
const rows = computed(() => {
  if (pipeline.value)
    return matchSessions({
      query: query.value,
      day: day.value,
      sort: sort.value,
    });
  return matchSessions({
    sport: sport.value,
    age: age.value,
    season: season.value,
  });
});
const count = computed(
  () =>
    `${rows.value.length} ${rows.value.length === 1 ? "session" : "sessions"}`,
);
const selection = computed(
  () =>
    [age.value && `Age ${age.value}`, season.value]
      .filter(Boolean)
      .join(", ") || "All sessions",
);
const labels = computed((): Record<string, string[]> => {
  if (filters.value)
    return {
      page: [sport.value + " page"],
      selection: [selection.value],
      results: [count.value, "matched"],
    };
  if (pipeline.value)
    return {
      result: [
        String(rows.value.length),
        rows.value.length === 1 ? "match" : "matches",
      ],
    };
  return { view: [cards.value ? "Card" : "Table", "view"] };
});
const inactive = computed(() => {
  if (!pipeline.value) return [];
  const muted = [];
  if (!day.value) muted.push("filter");
  if (!query.value.trim()) muted.push("search");
  return muted;
});
const description = computed(() =>
  filters.value
    ? `${sport.value} page. ${selection.value}. ${count.value} matched. Reset keeps the sport.`
    : props.alt,
);
</script>

<template>
  <ProjectDiagram
    :name="name"
    :alt="description"
    :labels="labels"
    :inactive="inactive"
    :resetting="filters && !age && !season"
  >
    <template #controls>
      <div v-if="filters" class="fields filters">
        <label
          >Sport
          <select v-model="sport" @change="reset">
            <option v-for="item in sports" :key="item">{{ item }}</option>
          </select>
        </label>
        <label
          >Age
          <select v-model="age">
            <option :value="undefined">Any</option>
            <option v-for="item in ages" :key="item" :value="item">
              {{ item }}
            </option>
          </select>
        </label>
        <label
          >Season
          <select v-model="season">
            <option value="">Any</option>
            <option v-for="item in seasons" :key="item">{{ item }}</option>
          </select>
        </label>
        <button type="button" @click="reset">Reset</button>
      </div>
      <div v-else-if="pipeline" class="fields search">
        <label
          >Search programs
          <input v-model="query" type="search" placeholder="Name or sport" />
        </label>
        <label
          >Day
          <select v-model="day">
            <option value="">Any</option>
            <option v-for="item in days" :key="item">{{ item }}</option>
          </select>
        </label>
        <label
          >Sort by
          <select v-model="sort">
            <option value="name">Name</option>
            <option value="age">Age</option>
          </select>
        </label>
      </div>
      <div v-else role="group" aria-label="Schedule layout">
        <button
          v-for="view in ['Table', 'Cards']"
          :key="view"
          type="button"
          :aria-pressed="cards === (view === 'Cards')"
          @click="cards = view === 'Cards'"
        >
          {{ view }}
        </button>
      </div>
    </template>
    <div class="schedule">
      <div class="summary" role="status">
        <strong>Sample schedule</strong>
        <span>{{ count }}</span>
      </div>
      <div v-if="rows.length" :class="{ cards }" role="list">
        <div
          v-for="row in rows"
          :key="row.name"
          class="session"
          role="listitem"
        >
          <strong>{{ row.name }}</strong>
          <span>{{ row.sport }} · Age {{ row.age }}</span>
          <span>{{ row.season }} · {{ row.day }} {{ row.time }}</span>
        </div>
      </div>
      <p v-else>
        {{
          filters
            ? "No sessions match. Try another age or season."
            : "No matches. Try another name or day."
        }}
      </p>
    </div>
  </ProjectDiagram>
</template>

<style scoped>
.fields,
[role="group"] {
  display: flex;
  flex-wrap: wrap;
  align-items: end;
}
.fields {
  gap: 0.6rem;
  flex: 1;
  padding: 0.5rem;
}
label {
  display: grid;
  gap: 0.15rem;
  font-weight: 600;
  font-size: 0.84rem;
}
input,
select {
  background: var(--paper);
  border: 1px solid var(--muted);
  border-radius: 2px;
  font-weight: 400;
  font-size: 1rem;
  padding: 0.35rem 0.5rem;
  min-height: 44px;
}
input {
  width: 100%;
  min-width: 0;
}
@media (forced-colors: none) {
  select {
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5 6 6.5 11 1.5' fill='none' stroke='%23173c45' stroke-width='2'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 0.75rem center;
    background-size: 0.75rem 0.5rem;
    padding-right: 2.125rem;
    cursor: pointer;
  }
}
.search label:first-child {
  flex: 1;
  min-width: 9rem;
}
button {
  min-height: 44px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.9rem;
  padding: 0 0.7rem;
}
button:hover {
  color: var(--red);
}
.fields button {
  text-decoration: underline;
}
button[aria-pressed="true"] {
  background: var(--ink);
  color: var(--paper);
}
.schedule {
  padding: 0.8rem 1.1rem 1rem;
  background: #fffdf6;
  border: 1px solid var(--rule);
  font-size: 0.96rem;
}
.summary {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.45rem;
  color: var(--red);
}
.session {
  display: grid;
  grid-template-columns: 1.3fr 1fr 1fr;
  gap: 0.5rem;
  border-top: 1px solid var(--rule);
  padding: 0.5rem 0;
}
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
  gap: 0.5rem;
}
.cards .session {
  display: flex;
  flex-direction: column;
  padding: 0.8rem;
  border: 1px solid var(--rule);
  border-top: 3px solid var(--ink);
  gap: 0.15rem;
}
@media (max-width: 620px) {
  .session {
    grid-template-columns: auto auto;
    justify-content: space-between;
    gap: 0.1rem;
  }
  .session strong {
    grid-column: 1/-1;
  }
  .fields {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    gap: 0.4rem;
    padding: 0.25rem;
    min-width: 0;
  }
  .filters {
    flex-basis: 100%;
  }
  .search {
    grid-template-columns: 1fr 1fr;
  }
  .search label:first-child {
    grid-column: 1/-1;
  }
  .fields button {
    grid-column: 1/-1;
    justify-self: start;
    padding: 0 0.2rem;
  }
  .schedule {
    padding: 0.65rem;
    font-size: 0.88rem;
  }
}
@media (max-width: 360px) and (forced-colors: none) {
  select {
    background-position: right 0.5rem center;
    padding-inline: 0.375rem 1.625rem;
  }
}
</style>
