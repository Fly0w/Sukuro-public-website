<script setup lang="ts">
// Page d'arrivée des liens de bio : /ig, /tt, /yt, /fb, /x (voir utils/storeLinks.ts).
definePageMeta({
  layout: 'go',
  validate: route => isSocialSlug(route.params.network),
})

type Platform = 'ios' | 'android' | 'other'

const { t } = useI18n()
const route = useRoute()
const { links, appStoreProviderToken } = useAppConfig().sukuro

const source = SOCIAL_NETWORKS[route.params.network as SocialSlug]
const googlePlayUrl = googlePlayCampaignUrl(links.googlePlay, source)
const appStoreUrl = appStoreCampaignUrl(links.appStore, source, appStoreProviderToken)

// Le site est statique : l'appareil n'est connu que dans le navigateur. D'ici là, les deux badges.
const platform = ref<Platform>('other')
onMounted(() => {
  const ua = navigator.userAgent
  if (/android/i.test(ua)) platform.value = 'android'
  // Un iPad récent se présente comme un Mac, mais avec un écran tactile.
  else if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) platform.value = 'ios'
})

const primaryUrl = computed(() => platform.value === 'ios' ? appStoreUrl : googlePlayUrl)
const secondary = computed(() => platform.value === 'ios'
  ? { url: googlePlayUrl, store: 'Google Play' }
  : { url: appStoreUrl, store: 'App Store' })

const shots = computed(() => [
  { src: '/go/kanji.webp', alt: t('about.pillars.kanji.desc') },
  { src: '/go/vocabulary.webp', alt: t('about.pillars.vocabulary.desc') },
  { src: '/go/grammar.webp', alt: t('about.pillars.grammar.desc') },
])

useSeoMeta({
  title: t('go.cta'),
  description: t('go.subtitle'),
  robots: 'noindex, follow',
})
</script>

<template>
  <div class="mx-auto flex w-full max-w-md flex-1 flex-col items-center px-5 pb-8 pt-14 text-center">
    <img src="/app_icon.png" alt="Sukuro" width="72" height="72" class="h-18 w-18 rounded-2xl shadow-md">
    <h1 class="mt-4 text-2xl font-bold leading-tight tracking-tight text-foreground">
      {{ t('landing.hero.title') }}
    </h1>
    <p class="mt-2 text-base leading-relaxed text-muted-foreground">
      {{ t('go.subtitle') }}
    </p>

    <div class="mt-6 flex min-h-30 w-full flex-col items-center justify-center">
      <template v-if="platform !== 'other'">
        <!-- Même onglet : les navigateurs intégrés (Instagram, TikTok) gèrent mal les nouveaux. -->
        <a
          :href="primaryUrl"
          class="flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-lg font-bold text-primary-foreground shadow-lg transition-transform active:scale-95"
        >
          <Icon name="lucide:download" class="h-5 w-5 shrink-0" />
          {{ t('go.cta') }}
        </a>
        <a :href="secondary.url" class="mt-2 inline-flex min-h-11 items-center px-3 text-sm text-muted-foreground underline underline-offset-4">
          {{ t('go.otherStore', { store: secondary.store }) }}
        </a>
      </template>
      <StoreBadges v-else :google-play-url="googlePlayUrl" :app-store-url="appStoreUrl" />
    </div>

    <div class="mt-5 grid w-full grid-cols-3 items-center gap-2.5">
      <img
        v-for="(shot, i) in shots"
        :key="shot.src"
        :src="shot.src"
        :alt="shot.alt"
        width="480"
        height="1044"
        class="h-auto w-full rounded-xl border border-border/60 shadow-md"
        :class="{ 'scale-105': i === 1 }"
      >
    </div>

    <NuxtLink to="/privacy-policy" class="mt-auto inline-flex min-h-11 items-center pt-6 text-xs text-muted-foreground underline underline-offset-4">
      {{ t('nav.privacy') }}
    </NuxtLink>
  </div>
</template>
