<script setup lang="ts">
// The model of the bee dance to try out: the learner sets the angle of the waggle run to "up" on the comb, its length
// and the position of the sun, and sees the comb with the dance and the map with the hive, the sun and the food. Its
// geometry is in BienentanzModell.ts. It asks for nothing and checks nothing; the exercise is BienentanzAblesen.
import { computed, ref } from "vue";
import { compassIndex, foodAzimuth, place, signed, spot, UNIT, waggle } from "./BienentanzModell.ts";

const props = defineProps<{
  /** The label of the slider for the angle of the waggle run to "up". */
  winkel: string;
  /** The label of the choice of the length of the dance. */
  laenge: string;
  /** The names of the four dances: round dance, short, medium and long waggle run. */
  laengenNamen: string[];
  /** The label of the choice of the sun. */
  sonne: string;
  /** The names of the three positions of the sun: morning, noon, evening. */
  sonnenNamen: string[];
  /** The eight directions, north first. */
  richtungen: string[];
  /** Left and right of "up". */
  seiten: string[];
  /** The result as a sentence, with {Winkel}, {Seite}, {Laenge}, {Sonne} and {Futter}. */
  ergebnis: string;
  /** The result of a round dance, with {Sonne}. */
  ergebnisRund: string;
  /** The result when the run goes straight up or straight down, with {Mitte}, {Laenge}, {Sonne} and {Futter}. */
  ergebnisGerade: string;
  /** "Up" and "down" for that result. */
  mitten: string[];
  /** The words "up", "sun", "hive" and "food" in the drawings. */
  beschriftung: string[];
  /** The description of the comb for screen readers. */
  wabeText: string;
  /** The description of the map for screen readers. */
  kartenText: string;
}>();

const angle = ref(45);
const length = ref(2);
const sunChoice = ref(1);
const SUNS = [90, 180, 270];

const sun = computed(() => SUNS[sunChoice.value] ?? 180);
const round = computed(() => length.value === 0);
const food = computed(() => foodAzimuth(sun.value, angle.value));
const ring = computed(() => Math.max(length.value, 1));
const CENTRE = 140;
// the index of the word for north in the labels of the drawings
const NORD = 4;
const sunSpot = computed(() => place(sun.value, 4.9, CENTRE, CENTRE, UNIT));
const foodSpot = computed(() => spot(food.value, ring.value, CENTRE, CENTRE));
const run = computed(() => waggle(angle.value, 28 + ring.value * 18, 100, 120));

const sentence = computed(() => {
  const direction = props.richtungen[compassIndex(food.value)] ?? "";
  const place_ = props.richtungen[compassIndex(sun.value)] ?? "";
  const straight = angle.value % 180 === 0;
  const text = round.value ? props.ergebnisRund : straight ? props.ergebnisGerade : props.ergebnis;
  return text
    .replace(/\{Mitte\}/g, props.mitten[angle.value === 0 ? 0 : 1] ?? "")
    .replace(/\{Winkel\}/g, String(Math.abs(signed(angle.value))))
    .replace(/\{Seite\}/g, props.seiten[angle.value < 0 ? 0 : 1] ?? "")
    .replace(/\{Laenge\}/g, props.laengenNamen[length.value] ?? "")
    .replace(/\{Sonne\}/g, place_)
    .replace(/\{Futter\}/g, direction);
});
</script>

<template>
  <div class="bienentanz-modell">
    <div class="bienentanz-regler">
      <label class="bienentanz-feld">
        <span>{{ winkel }}: {{ angle }}°</span>
        <input v-model.number="angle" type="range" min="-180" max="180" step="15" :disabled="round" />
      </label>
      <label class="bienentanz-feld">
        <span>{{ laenge }}</span>
        <select v-model.number="length">
          <option v-for="(name, index) in laengenNamen" :key="index" :value="index">{{ name }}</option>
        </select>
      </label>
      <label class="bienentanz-feld">
        <span>{{ sonne }}</span>
        <select v-model.number="sunChoice">
          <option v-for="(name, index) in sonnenNamen" :key="index" :value="index">{{ name }}</option>
        </select>
      </label>
    </div>
    <p aria-live="polite" class="bienentanz-ergebnis">{{ sentence }}</p>
    <div class="bienentanz-bilder">
      <svg viewBox="0 0 200 200" role="img" :aria-label="wabeText" class="bienentanz-wabe">
        <rect x="4" y="4" width="192" height="192" rx="10" class="bienentanz-flaeche" />
        <line x1="100" y1="120" x2="100" y2="24" class="bienentanz-oben" />
        <circle v-if="round" cx="100" cy="110" r="30" class="bienentanz-rund" />
        <template v-else>
          <polyline :points="run" class="bienentanz-lauf" />
        </template>
        <circle cx="100" cy="120" r="5" class="bienentanz-punkt" />
        <text x="104" y="22" class="bienentanz-text">{{ beschriftung[0] }}</text>
      </svg>
      <svg viewBox="0 0 280 280" role="img" :aria-label="kartenText" class="bienentanz-karte">
        <rect x="2" y="2" width="276" height="276" rx="10" class="bienentanz-flaeche" />
        <circle v-for="r in 3" :key="r" :cx="CENTRE" :cy="CENTRE" :r="(r + 0.8) * UNIT" class="bienentanz-ring" />
        <line :x1="CENTRE" :y1="CENTRE" :x2="sunSpot.x" :y2="sunSpot.y" class="bienentanz-sonnenlinie" />
        <circle :cx="sunSpot.x" :cy="sunSpot.y" r="10" class="bienentanz-sonne" />
        <text :x="sunSpot.x" :y="sunSpot.y + 22" text-anchor="middle" class="bienentanz-text">
          {{ beschriftung[1] }}
        </text>
        <line x1="22" y1="40" x2="22" y2="14" class="bienentanz-nord" />
        <path d="M17 20 L22 12 L27 20 Z" class="bienentanz-pfeil" />
        <text x="32" y="30" class="bienentanz-text">{{ beschriftung[NORD] }}</text>
        <rect :x="CENTRE - 7" :y="CENTRE - 7" width="14" height="14" class="bienentanz-stock" />
        <text :x="CENTRE" :y="CENTRE + 22" text-anchor="middle" class="bienentanz-text">{{ beschriftung[2] }}</text>
        <circle v-if="round" :cx="CENTRE" :cy="CENTRE" :r="UNIT * 1.2" class="bienentanz-nah" />
        <g v-else>
          <circle :cx="foodSpot.x" :cy="foodSpot.y" r="10" class="bienentanz-futter" />
          <text :x="foodSpot.x" :y="foodSpot.y - 14" text-anchor="middle" class="bienentanz-text">
            {{ beschriftung[3] }}
          </text>
        </g>
      </svg>
    </div>
  </div>
</template>

<style scoped>
.bienentanz-regler {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.5rem;
}

.bienentanz-feld {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 11rem;
}

.bienentanz-feld input,
.bienentanz-feld select {
  min-height: 2.75rem;
}

.bienentanz-ergebnis {
  margin-block: 0.75rem;
}

.bienentanz-bilder {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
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

.bienentanz-rund {
  fill: none;
  stroke: var(--page-accent);
  stroke-width: 2.5;
  stroke-dasharray: 6 4;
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

.bienentanz-futter {
  fill: var(--page-accent);
  stroke: var(--page-text);
  stroke-width: 1.5;
}

.bienentanz-nah {
  fill: none;
  stroke: var(--page-accent);
  stroke-width: 2.5;
  stroke-dasharray: 6 4;
}

.bienentanz-text {
  fill: var(--page-text);
  font-size: 11px;
  font-weight: 600;
}
.bienentanz-nord {
  stroke: var(--page-text);
  stroke-width: 2;
}

.bienentanz-pfeil {
  fill: var(--page-text);
}
</style>
