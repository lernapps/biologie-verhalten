<script setup lang="ts">
// The exercise "Bienentanz ablesen": a comb with the waggle run of a dance and a map with the hive, the sun and five
// meadows; the learner chooses the meadow of the food. Its logic is in BienentanzAblesen.ts, its geometry in
// BienentanzModell.ts. It is the input of the task: it emits the letter of the meadow with answer, and the explainer
// draws "Prüfen", checks, gives the feedback, the task number and "Neue Aufgabe".
import { computed, ref } from "vue";
import { direction, fill, generate } from "./BienentanzAblesen.ts";
import { place, spot, UNIT, waggle } from "./BienentanzModell.ts";

const props = defineProps<{
  /** The task, with {Sonne}, {Winkel}, {Seite} and {Laenge}. */
  task: string;
  /** The eight directions, north first. */
  richtungen: string[];
  /** Left and right of "up" on the comb. */
  seiten: string[];
  /** The three lengths of the waggle run: short, medium, long. */
  laengen: string[];
  /** "Meadow" before a letter. */
  wiese: string;
  /** The question above the choice of meadows. */
  wahl: string;
  /** The description of the comb for screen readers, with {Winkel}, {Seite} and {Laenge}. */
  wabeText: string;
  /** The description of the map for screen readers, with {Sonne}. */
  kartenText: string;
  /** The words "up", "sun" and "hive" in the drawings. */
  beschriftung: string[];
  /** The app's message for each typical mistake. */
  mistakes: string[];
  /** The task number, which the explainer gives. */
  seed: number;
  /** Whether the explainer checked the answer now. */
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [string] }>();

const current = computed(() => generate(props.seed, props));
const chosen = ref("");
function choose(letter: string): void {
  chosen.value = letter;
  emit("answer", letter);
}

const CENTRE = 140;
// the index of the word for north in the labels of the drawings
const NORD = 3;
const sun = computed(() => place(current.value.sun, 4.9, CENTRE, CENTRE, UNIT));
const spots = computed(() =>
  current.value.meadows.map((m) => ({ ...spot(m.azimuth, m.ring, CENTRE, CENTRE), letter: m.letter })),
);
const run = computed(() => waggle(current.value.angle, 28 + current.value.ring * 18, 100, 120));
</script>

<template>
  <div class="bienentanz-ablesen">
    <p>{{ fill(task, current, $props) }}</p>
    <div class="bienentanz-bilder">
      <svg viewBox="0 0 200 200" role="img" :aria-label="fill(wabeText, current, $props)" class="bienentanz-wabe">
        <rect x="4" y="4" width="192" height="192" rx="10" class="bienentanz-flaeche" />
        <line x1="100" y1="120" x2="100" y2="24" class="bienentanz-oben" />
        <polyline :points="run" class="bienentanz-lauf" />
        <circle cx="100" cy="120" r="5" class="bienentanz-punkt" />
        <text x="104" y="22" class="bienentanz-text">{{ beschriftung[0] }}</text>
      </svg>
      <svg viewBox="0 0 280 280" role="img" :aria-label="fill(kartenText, current, $props)" class="bienentanz-karte">
        <rect x="2" y="2" width="276" height="276" rx="10" class="bienentanz-flaeche" />
        <circle
          v-for="ring in 3"
          :key="ring"
          :cx="CENTRE"
          :cy="CENTRE"
          :r="(ring + 0.8) * UNIT"
          class="bienentanz-ring"
        />
        <line :x1="CENTRE" :y1="CENTRE" :x2="sun.x" :y2="sun.y" class="bienentanz-sonnenlinie" />
        <circle :cx="sun.x" :cy="sun.y" r="10" class="bienentanz-sonne" />
        <text :x="sun.x" :y="sun.y + 22" text-anchor="middle" class="bienentanz-text">{{ beschriftung[1] }}</text>
        <line x1="22" y1="40" x2="22" y2="14" class="bienentanz-nord" />
        <path d="M17 20 L22 12 L27 20 Z" class="bienentanz-pfeil" />
        <text x="32" y="30" class="bienentanz-text">{{ beschriftung[NORD] }}</text>
        <rect :x="CENTRE - 7" :y="CENTRE - 7" width="14" height="14" class="bienentanz-stock" />
        <text :x="CENTRE" :y="CENTRE + 22" text-anchor="middle" class="bienentanz-text">{{ beschriftung[2] }}</text>
        <g v-for="spot in spots" :key="spot.letter">
          <circle :cx="spot.x" :cy="spot.y" r="10" class="bienentanz-wiese" />
          <text :x="spot.x" :y="spot.y + 4" text-anchor="middle" class="bienentanz-buchstabe">{{ spot.letter }}</text>
        </g>
      </svg>
    </div>
    <fieldset class="bienentanz-wahl">
      <legend>{{ wahl }}</legend>
      <label v-for="meadow in current.meadows" :key="meadow.letter" class="bienentanz-option">
        <input
          type="radio"
          name="wiese"
          :value="meadow.letter"
          :checked="chosen === meadow.letter"
          @change="choose(meadow.letter)"
        />
        <span
          >{{ wiese }} {{ meadow.letter }} ({{ direction(meadow.azimuth, $props) }},
          {{ laengen[meadow.ring - 1] }})</span
        >
      </label>
    </fieldset>
  </div>
</template>

<style scoped>
.bienentanz-bilder {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-block: 0.5rem;
}

.bienentanz-wabe {
  width: 12rem;
  max-width: 100%;
}

.bienentanz-karte {
  width: 15rem;
  max-width: 100%;
}

.bienentanz-flaeche {
  fill: var(--page-surface);
  stroke: var(--page-border);
}

.bienentanz-oben,
.bienentanz-sonnenlinie {
  stroke: var(--page-muted);
  stroke-width: 1.5;
  stroke-dasharray: 4 4;
}

.bienentanz-lauf {
  fill: none;
  stroke: var(--page-accent);
  stroke-width: 2.5;
}

.bienentanz-punkt,
.bienentanz-stock {
  fill: var(--page-text);
}

.bienentanz-ring {
  fill: none;
  stroke: var(--page-border);
  stroke-dasharray: 2 4;
}

.bienentanz-sonne {
  fill: #f2c200;
  stroke: var(--page-text);
  stroke-width: 1.5;
}

.bienentanz-wiese {
  fill: var(--page-background);
  stroke: var(--page-text);
  stroke-width: 1.5;
}

.bienentanz-buchstabe,
.bienentanz-text {
  fill: var(--page-text);
  font-size: 11px;
  font-weight: 600;
}

.bienentanz-wahl {
  border: 0;
  padding: 0;
  margin: 0;
}

.bienentanz-option {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
}
.bienentanz-nord {
  stroke: var(--page-text);
  stroke-width: 2;
}

.bienentanz-pfeil {
  fill: var(--page-text);
}
</style>
