<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useMotion } from '@/composables/useMotion'
import type { ProjectVideo } from '@/types/project'
import { projectVideoTranscripts } from '@/data/projects/generated/videoTranscripts'
const props = withDefaults(
  defineProps<{
    video: ProjectVideo
    headingLevel?: 'h2' | 'h3'
    eager?: boolean
  }>(),
  { headingLevel: 'h3', eager: false },
)
// Resolve by the MP4 basename so the existing project video data stays untouched.
const transcriptKey = computed(
  () =>
    props.video.src
      .split('/')
      .pop()
      ?.split(/[?#]/)[0]
      ?.replace(/\.mp4$/i, '') || '',
)
const generated = computed(() => projectVideoTranscripts[transcriptKey.value])
const captionsSrc = computed(() => props.video.captionsSrc || generated.value?.captionsSrc)
const transcript = computed(() =>
  props.video.transcript?.length ? props.video.transcript : generated.value?.transcript,
)
const motion = useMotion()
const active = ref(false)
const failed = ref(false)
const playing = ref(false)
const finished = ref(false)
const userPaused = ref(false)
const autoplayBlocked = ref(false)
const visible = ref(false)
const pageVisible = ref(true)
const systemReduced = ref(true)
const saveData = ref(false)
const frame = ref<HTMLElement>()
const player = ref<HTMLVideoElement>()
let observer: IntersectionObserver | undefined
let mediaQuery: MediaQueryList | undefined
let environmentPause = false
let disposed = false
let starting = false
const autoplayAllowed = computed(() =>
  Boolean(
    props.video.autoplay &&
    motion.available.value &&
    motion.resolved.value === 'full' &&
    !systemReduced.value &&
    !saveData.value &&
    pageVisible.value &&
    visible.value,
  ),
)
function pauseForEnvironment() {
  if (player.value && !player.value.paused) {
    environmentPause = true
    player.value.pause()
  }
}
async function start(manual: boolean) {
  if (starting || disposed) return
  if (!manual && !active.value && frame.value?.contains(document.activeElement)) return
  starting = true
  failed.value = false
  if (manual) {
    userPaused.value = false
    finished.value = false
  }
  active.value = true
  await nextTick()
  const media = player.value
  try {
    if (!media || disposed) return
    if (!manual && !autoplayAllowed.value) return
    if (manual && media.ended) media.currentTime = 0
    if (manual) media.focus({ preventScroll: true })
    await media.play()
    if (!manual && !autoplayAllowed.value) pauseForEnvironment()
  } catch {
    if (!manual) {
      autoplayBlocked.value = true
      active.value = false
    }
    // Keep a play control available if autoplay is blocked by the browser.
  } finally {
    starting = false
  }
}
function play() {
  void start(true)
}
function onPlay() {
  environmentPause = false
  playing.value = true
  userPaused.value = false
  finished.value = false
}
function onPause() {
  playing.value = false
  if (environmentPause || (props.video.autoplay && !autoplayAllowed.value) || document.hidden)
    environmentPause = false
  else userPaused.value = true
}
function onEnded() {
  playing.value = false
  finished.value = true
}
function updateSystemMotion() {
  systemReduced.value = mediaQuery?.matches ?? true
}
function visibilityChanged() {
  pageVisible.value = !document.hidden
}
function otherPlayback(event: Event) {
  const media = event.target
  if (
    !(media instanceof HTMLMediaElement) ||
    media === player.value ||
    media.classList.contains('intro-preview-video')
  )
    return
  if (playing.value) {
    userPaused.value = true
    pauseForEnvironment()
  }
}
watch(autoplayAllowed, (allowed) => {
  if (!allowed) pauseForEnvironment()
  else if (!userPaused.value && !finished.value && !autoplayBlocked.value) void start(false)
})
// Native playback can be started even when autoplay is disabled. Still respond
// to subsequent visibility or motion changes in that manually started state.
watch(
  [visible, pageVisible, systemReduced, motion.resolved],
  ([inView, page, reduced, preference]) => {
    if (props.video.autoplay && (!inView || !page || reduced || preference === 'reduce'))
      pauseForEnvironment()
  },
)
onMounted(() => {
  if (!props.video.autoplay) return
  mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  updateSystemMotion()
  mediaQuery.addEventListener('change', updateSystemMotion)
  saveData.value = Boolean(
    (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData,
  )
  visibilityChanged()
  document.addEventListener('visibilitychange', visibilityChanged)
  document.addEventListener('play', otherPlayback, true)
  if ('IntersectionObserver' in window && frame.value) {
    observer = new IntersectionObserver(
      ([entry]) => {
        visible.value = Boolean(entry?.isIntersecting && entry.intersectionRatio >= 0.5)
      },
      { threshold: [0, 0.5] },
    )
    observer.observe(frame.value)
  }
  // Without visibility observation, retain manual playback rather than guessing.
})
onBeforeUnmount(() => {
  disposed = true
  observer?.disconnect()
  mediaQuery?.removeEventListener('change', updateSystemMotion)
  document.removeEventListener('visibilitychange', visibilityChanged)
  document.removeEventListener('play', otherPlayback, true)
  const media = player.value
  if (!media) return
  media.pause()
  media.removeAttribute('src')
  media.load()
})
</script>

<template>
  <section :id="video.id" class="project-video" :aria-label="video.title" tabindex="-1">
    <component :is="headingLevel" class="project-video-title">{{ video.title }}</component>
    <p>{{ video.caption }}</p>
    <p v-for="paragraph in video.paragraphs" :key="paragraph">
      {{ paragraph }}
    </p>
    <div
      ref="frame"
      class="project-video-frame"
      :style="{ aspectRatio: `${video.width} / ${video.height}` }"
    >
      <video
        v-if="active"
        ref="player"
        loop
        :src="video.src"
        :poster="video.poster"
        :width="video.width"
        :height="video.height"
        :aria-label="video.title"
        :muted="video.autoplay || undefined"
        controls
        playsinline
        preload="none"
        tabindex="0"
        @play="onPlay"
        @pause="onPause"
        @ended="onEnded"
        @error="failed = true"
      >
        <track
          v-if="captionsSrc"
          kind="captions"
          :src="captionsSrc"
          srclang="en"
          label="English"
          default
        />
        Your browser does not support embedded video.
      </video>
      <button
        v-else
        class="project-video-play"
        type="button"
        :aria-label="`Play video: ${video.title}`"
        @click="play"
      >
        <img
          :src="video.poster"
          :alt="`Preview frame from the video: ${video.title}`"
          :width="video.width"
          :height="video.height"
          :loading="eager ? 'eager' : 'lazy'"
          :fetchpriority="eager ? 'high' : 'auto'"
          decoding="async"
        />
        <span class="project-video-play-label"
          ><span aria-hidden="true">▶</span> {{ video.playLabel || 'Watch video' }}</span
        >
      </button>
    </div>
    <p v-if="failed" role="alert" class="project-video-error">
      This video couldn't be played. Please try again later or use the MP4 link below.
    </p>
    <a class="project-video-file" :href="video.src" target="_blank" rel="noopener noreferrer"
      >Open video as MP4<span class="visually-hidden"> (opens in a new tab)</span></a
    >
    <details v-if="transcript?.length" class="project-video-transcript">
      <summary>{{ video.transcriptLabel || 'Read the video transcript' }}</summary>
      <p v-for="paragraph in transcript" :key="paragraph">
        {{ paragraph }}
      </p>
      <a v-if="generated?.transcriptSrc" :href="generated.transcriptSrc" download
        >Download transcript as text</a
      >
    </details>
  </section>
</template>

<style scoped>
.project-video {
  margin-block: 2rem;
  scroll-margin-block-start: 2rem;
}
.project-video-title {
  color: var(--ink);
  font-size: 1.125rem;
}
.project-video-frame {
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--soft-surface);
}
.project-video-frame video {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.project-video-play {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  padding: 0;
  border: 0;
  color: var(--action-text);
  background: var(--soft-surface);
  cursor: pointer;
}
.project-video-play img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.project-video-play-label {
  position: absolute;
  inset: auto 50% 1rem auto;
  transform: translateX(50%);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  max-width: calc(100% - 1rem);
  width: max-content;
  white-space: normal;
  text-align: center;
  min-height: 48px;
  padding: 0.65rem 1rem;
  border-radius: 6px;
  background: var(--action-bg);
  color: var(--action-text);
  font: 500 1rem var(--font);
}
.project-video-play:hover .project-video-play-label {
  background: var(--action-hover);
}
.project-video-play:focus-visible {
  outline: 3px solid var(--focus);
  outline-offset: -4px;
}
.project-video-file {
  display: inline-block;
  min-height: 44px;
  padding-block: 0.65rem;
  font-size: 0.875rem;
}
.project-video-error {
  border-left: 3px solid var(--focus);
  padding-left: 1rem;
}
.project-video-transcript summary {
  min-height: 44px;
  cursor: pointer;
  padding-block: 0.65rem;
}
</style>
