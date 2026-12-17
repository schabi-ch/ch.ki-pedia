<template>
  <q-page class="q-pa-md home-page">

    <!-- <q-banner class="preview-banner" rounded>
      <template v-slot:avatar>
        <q-icon name="construction" color="warning" />
      </template>
<span class="preview-banner-text">
  <strong>{{ $t('preview.label') }}</strong> {{ $t('preview.message') }}
</span>
</q-banner> -->

    <q-banner v-if="showRomanshNotice" class="preview-banner romansh-notice-banner" rounded>
      <template v-slot:avatar>
        <q-icon name="info" color="warning" />
      </template>
      <div class="preview-banner-text">
        <p>
          Actualmain na datti anc betg avunda datas en rumantsch en ils gronds models linguistics d'intelligenza
          artifiziala per garantir resultats d'auta qualitad. Per ki-pedia resta vinavant la finamira da pudair
          porscher questa pagina era per rumantsch.
        </p>
        <p>
          At present, there is not yet enough Romansh data in large AI language models to ensure high-quality results.
          For ki-pedia, offering this site in Romansh remains an ongoing goal.
        </p>
      </div>
    </q-banner>

    <site-nav-links v-if="showHomeNav" variant="home" />

    <template v-if="!store.searchQuery">
      <section class="hero-section">
        <div class="hero-content">
          <h1 class="hero-title text-primary" :aria-label="branding.pageTitle">
            {{ branding.logoPrefix }}<span class="hero-title-accent">-pedia</span>.
          </h1>
          <p class="hero-claim">{{ $t('home.claim') }}</p>
          <p class="hero-intro">{{ $t('home.intro') }}</p>

          <q-form @submit.prevent="onSearch" class="hero-search">
            <svg class="hero-search-prompt" viewBox="6 1 13 22" aria-hidden="true" focusable="false">
              <polyline points="8.5 3.5 16.5 12 8.5 20.5" fill="none" stroke="currentColor" stroke-width="4"
                stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <div class="search-wrapper">
              <q-input v-model="searchInput" rounded standout="bg-white text-dark"
                :placeholder="$t('search.placeholder')" :aria-label="$t('search.placeholder')"
                class="search-input-hero" autofocus @update:model-value="onLiveSearch"
                @keydown.down.prevent="highlightNext" @keydown.up.prevent="highlightPrev"
                @keydown.enter.prevent="onEnter" @keydown.escape="closeSuggestions" @blur="onBlur" autocomplete="off">
                <template v-slot:prepend>
                  <q-icon name="search" color="grey-5" />
                </template>
                <template v-slot:append>
                  <search-language-selector :compact="$q.screen.xs" align-right
                    class="search-language-inline" @change="onSearchLanguageChange" />
                </template>
              </q-input>
              <search-suggestions-menu v-model="showSuggestions" :suggestions="suggestions"
                :highlighted-index="highlightedIndex" @select="openArticle($event.title)" />
            </div>
          </q-form>

          <p class="hero-important">
            <strong>{{ $t('home.important.label') }}</strong> {{ $t('home.important.text') }}
          </p>
        </div>
      </section>

      <section class="home-band" aria-labelledby="home-what-is-title">
        <div class="home-container">
          <header class="home-section-head">
            <h2 id="home-what-is-title" class="home-section-title">{{ text('home.whatIs.title') }}</h2>
            <p class="home-section-lead">{{ $t('home.whatIs.lead') }}</p>
          </header>

          <div class="step-tabs" role="tablist" :aria-label="text('home.whatIs.title')"
            @keydown.right.prevent="moveStep(1)" @keydown.left.prevent="moveStep(-1)"
            @keydown.home.prevent="selectStep(0, true)" @keydown.end.prevent="selectStep(steps.length - 1, true)">
            <button v-for="(step, index) in steps" :key="step.key" :id="`home-step-tab-${step.key}`"
              :ref="(el) => setTabRef(el, index)" type="button" role="tab" class="step-tab"
              :class="{ 'step-tab--active': index === activeStep }" :aria-selected="index === activeStep"
              :aria-controls="`home-step-panel-${step.key}`" :tabindex="index === activeStep ? 0 : -1"
              @click="selectStep(index)">
              <span class="step-tab__number">{{ index + 1 }}</span>
              <span class="step-tab__title">{{ step.title }}</span>
              <span class="step-tab__teaser">{{ step.teaser }}</span>
            </button>
          </div>

          <div v-for="(step, index) in steps" v-show="index === activeStep" :key="step.key"
            :id="`home-step-panel-${step.key}`" role="tabpanel" :aria-labelledby="`home-step-tab-${step.key}`"
            class="step-panel">
            <article v-for="card in step.cards" :key="card.title" class="step-card">
              <h3 class="step-card__title">{{ card.title }}</h3>
              <p class="step-card__text">{{ card.text }}</p>
            </article>
          </div>
        </div>
      </section>

      <section class="home-container home-good-to-know" aria-labelledby="home-good-to-know-title">
        <h2 id="home-good-to-know-title" class="home-section-title">{{ $t('home.goodToKnow.title') }}</h2>
        <div class="fact-grid">
          <div v-for="fact in facts" :key="fact.key" class="fact">
            <h3 class="fact__title">{{ text(`home.goodToKnow.${fact.key}.title`) }}</h3>
            <i18n-t :keypath="`home.goodToKnow.${fact.key}.text`" tag="p" scope="global" class="fact__text">
              <template #brandName>{{ brandName }}</template>
              <template #link>
                <a v-if="fact.href" :href="fact.href" target="_blank" rel="noopener">{{
                  text(`home.goodToKnow.${fact.key}.linkLabel`) }}</a>
                <router-link v-else-if="fact.to" :to="fact.to">{{
                  text(`home.goodToKnow.${fact.key}.linkLabel`) }}</router-link>
              </template>
            </i18n-t>
          </div>
        </div>
      </section>
    </template>

    <div v-else>
      <div class="row items-center q-my-md q-gutter-sm">
        <q-form @submit.prevent="onSearch" class="row items-center q-gutter-sm">
          <q-input v-model="searchInput" outlined dense :placeholder="$t('search.placeholder')" class="search-input" />
          <q-btn color="primary" icon="search" dense type="submit" :loading="store.searchLoading" no-caps />
        </q-form>
        <search-language-selector @change="onSearchLanguageChange" />
      </div>

      <div class="text-subtitle1 text-grey-7 q-mb-md">
        {{ $t('search.results', { query: store.searchQuery }) }}
      </div>

      <q-banner v-if="store.searchError" class="bg-negative text-white q-mb-md">
        {{ store.searchError }}
      </q-banner>

      <q-card v-if="store.searchResults.length" flat class="results-list">
        <q-list separator>
          <q-item v-for="result in store.searchResults" :key="result.pageid" clickable v-ripple :active="false"
            @click="openArticle(result.title)">
            <q-item-section avatar class="suggestion-thumb">
              <q-avatar rounded size="40px" v-if="result.thumbnail">
                <img :src="result.thumbnail" :alt="result.title" />
              </q-avatar>
              <q-avatar rounded size="40px" color="grey-2" text-color="grey-5" icon="article" v-else />
            </q-item-section>
            <q-item-section>
              <q-item-label class="text-weight-bold">{{ result.title }}</q-item-label>
              <q-item-label caption class="result-description">{{ result.description || result.snippet }}</q-item-label>
            </q-item-section>
          </q-item>
        </q-list>
      </q-card>

      <div v-else-if="!store.searchLoading" class="text-center text-grey-6 q-mt-xl">
        {{ $t('search.noResults', { query: store.searchQuery }) }}
      </div>

      <div v-if="store.searchLoading" class="row justify-center q-mt-xl">
        <q-spinner color="primary" size="3em" />
      </div>
    </div>
  </q-page>
</template>

<script lang="ts">
import { computed, defineComponent, nextTick, ref, watch, type ComponentPublicInstance } from 'vue';
import { useI18n } from 'vue-i18n';
import { useWikipediaStore } from 'stores/wikipedia';
import { getWikiLang } from 'boot/i18n';
import { useSearchSuggestions } from 'src/composables/useSearchSuggestions';
import SearchLanguageSelector from 'components/SearchLanguageSelector.vue';
import SearchSuggestionsMenu from 'components/SearchSuggestionsMenu.vue';
import SiteNavLinks from 'components/SiteNavLinks.vue';
import { resolveCurrentBranding } from 'src/utils/branding';
import { SITE_NAV_PLACEMENT } from 'src/utils/site-nav';

// The three steps of "What ki-pedia is – and what it isn't" and the cards
// each one reveals; the texts live under home.whatIs.<step>.cards.<card>.
const STEPS = [
  { key: 'ask', cards: ['questions', 'simplify'] },
  { key: 'check', cards: ['notOriginal', 'stillAi', 'twoWindows'] },
  { key: 'understand', cards: ['classroom', 'designed'] },
] as const;

const FACTS: ReadonlyArray<{ key: string; href?: string; to?: string }> = [
  { key: 'notWikipedia' },
  { key: 'transparency', href: 'https://github.com/schabi-ch/ch.ki-pedia' },
  { key: 'privacy' },
  { key: 'feedback', to: '/imprint' },
];

export default defineComponent({
  name: 'IndexPage',

  components: {
    SearchLanguageSelector,
    SearchSuggestionsMenu,
    SiteNavLinks,
  },

  setup () {
    const store = useWikipediaStore();
    const { locale, t } = useI18n({ useScope: 'global' });
    const branding = resolveCurrentBranding();
    const brandName = branding.brandName;
    const showHomeNav = SITE_NAV_PLACEMENT === 'home';

    // Keys below are assembled at runtime, so they bypass the typed key union.
    function text (key: string) {
      return t(key as Parameters<typeof t>[0], { brandName });
    }

    const steps = computed(() => STEPS.map((step) => ({
      key: step.key,
      title: text(`home.whatIs.${step.key}.title`),
      teaser: text(`home.whatIs.${step.key}.teaser`),
      cards: step.cards.map((card) => ({
        title: text(`home.whatIs.${step.key}.cards.${card}.title`),
        text: text(`home.whatIs.${step.key}.cards.${card}.text`),
      })),
    })));

    // Tabs pattern: arrow keys move between the steps, only the active tab is
    // in the tab order.
    const activeStep = ref(0);
    const tabRefs: Array<HTMLElement | null> = [];

    function setTabRef (el: Element | ComponentPublicInstance | null, index: number) {
      tabRefs[index] = el instanceof HTMLElement ? el : null;
    }

    function selectStep (index: number, focus = false) {
      activeStep.value = index;
      if (focus) {
        void nextTick(() => tabRefs[index]?.focus());
      }
    }

    function moveStep (delta: number) {
      selectStep((activeStep.value + delta + STEPS.length) % STEPS.length, true);
    }
    const showRomanshNotice = computed(() => locale.value === 'rm');
    const {
      suggestions,
      showSuggestions,
      highlightedIndex,
      onLiveSearch,
      closeSuggestions,
      onBlur,
      highlightNext,
      highlightPrev,
      getHighlightedSuggestion,
      resetSuggestions,
    } = useSearchSuggestions();

    // The UI language decides which Wikipedia we query, so a switch - here or
    // in the header - has to redo the current search in the new edition.
    watch(locale, () => {
      resetSuggestions();
      if (store.searchQuery) {
        void store.search(store.searchQuery);
      }
    });

    return {
      branding,
      brandName,
      showHomeNav,
      text,
      steps,
      facts: FACTS,
      activeStep,
      setTabRef,
      selectStep,
      moveStep,
      showRomanshNotice,
      store,
      suggestions,
      showSuggestions,
      highlightedIndex,
      onLiveSearch,
      closeSuggestions,
      onBlur,
      highlightNext,
      highlightPrev,
      getHighlightedSuggestion,
      resetSuggestions,
    };
  },

  data () {
    return {
      searchInput: '',
    };
  },

  watch: {
    '$route.query.q': {
      immediate: true,
      handler (q: string | string[] | undefined) {
        const query = Array.isArray(q) ? q[0] : q;

        if (query) {
          this.searchInput = query;
          void this.store.search(query);
          return;
        }

        this.searchInput = '';
        this.resetSuggestions();
        this.store.clearSearch();
      },
    },
  },

  methods: {
    onSearch () {
      const q = this.searchInput.trim();
      if (!q) return;
      this.resetSuggestions();
      void this.$router.push({ path: '/', query: { q } });
    },

    onEnter () {
      const selected = this.getHighlightedSuggestion();

      if (selected) {
        this.openArticle(selected.title);
        return;
      }

      this.onSearch();
    },

    // The locale watcher in setup() refreshes the results; the input keeps the
    // typed query so suggestions can be fetched again from the new Wikipedia.
    onSearchLanguageChange () {
      if (this.searchInput.trim()) {
        this.onLiveSearch(this.searchInput);
      }
    },

    openArticle (title: string) {
      this.resetSuggestions();
      void this.$router.push({ path: `/article/${getWikiLang()}/${encodeURIComponent(title)}` });
    },
  },
});
</script>

<style lang="scss" scoped>
.romansh-notice-banner {
  margin-top: 8px;
}

.home-page {
  --home-accent: #522881;
  --home-accent-soft: #d3c6e1;
  --home-border: rgba(82, 40, 129, 0.16);
  --home-band: rgba(82, 40, 129, 0.05);
  --home-active-bg: #522881;
  --home-active-text: #ffffff;
  padding-bottom: 0 !important;
}

.body--dark .home-page {
  --home-accent: #c4abe6;
  --home-accent-soft: #6b5490;
  --home-border: rgba(255, 255, 255, 0.12);
  --home-band: rgba(255, 255, 255, 0.03);
  --home-active-bg: #4a2d75;
  --home-active-text: #ffffff;
}

.hero-section {
  padding: 32px 0 56px;
}

.hero-content {
  max-width: 1120px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
}

.hero-title {
  margin: 0;
  font-family: 'SpaceGrotesk', sans-serif;
  font-weight: 700;
  font-size: clamp(3rem, 8vw, 5.5rem);
  letter-spacing: -0.03em;
  line-height: 1;
}

.hero-title-accent {
  color: #d3c6e1;
}

.hero-claim {
  margin: 12px 0 0;
  font-family: 'SpaceGrotesk', sans-serif;
  font-weight: 700;
  font-size: clamp(1.4rem, 3.4vw, 2rem);
  line-height: 1.2;
  letter-spacing: -0.01em;
  color: var(--home-accent);
}

.hero-intro {
  margin: 16px 0 0;
  max-width: 680px;
  font-size: 1.1rem;
  line-height: 1.6;
  color: var(--kp-text-primary);
}

.hero-search {
  display: flex;
  align-items: center;
  gap: 20px;
  width: 100%;
  // Same right edge as the intro text and the important box.
  max-width: 680px;
  margin: 48px 0 0;
}

.hero-search-prompt {
  flex: none;
  // Tight viewBox: the stroke starts at the left edge, in line with the logo.
  height: 68px;
  width: auto;
  aspect-ratio: 13 / 22;
  color: var(--home-accent);
}

.hero-search .search-wrapper {
  flex: 1;
  min-width: 0;
}

.hero-important {
  margin: 56px 0 0;
  max-width: 680px;
  padding: 14px 18px;
  text-align: left;
  font-size: 1rem;
  line-height: 1.55;
  border: 2px solid var(--home-accent);
  border-radius: 16px;
  background: var(--kp-surface);
  color: var(--kp-text-primary);
}

.home-container {
  max-width: 1120px;
  margin: 0 auto;
}

.home-band {
  // Full-bleed band inside the padded q-page.
  margin: 0 -16px;
  padding: 48px 16px 56px;
  background: var(--home-band);
  border-top: 1px solid var(--home-border);
  border-bottom: 1px solid var(--home-border);
}

.home-section-head {
  margin-bottom: 24px;
}

.home-section-title {
  margin: 0;
  font-family: 'SpaceGrotesk', sans-serif;
  font-weight: 700;
  font-size: clamp(1.5rem, 3vw, 2rem);
  line-height: 1.2;
  letter-spacing: -0.01em;
  color: var(--kp-text-primary);
}

.home-section-lead {
  margin: 6px 0 0;
  font-size: 1.05rem;
  color: var(--kp-text-secondary);
}

.step-tabs {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
}

.step-tab {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 22px 24px;
  text-align: left;
  font: inherit;
  cursor: pointer;
  border: 2px solid var(--home-accent);
  border-radius: 16px;
  background: var(--kp-surface);
  color: var(--home-accent);
}

.step-tab:hover:not(.step-tab--active) {
  box-shadow: var(--kp-shadow-sm);
  transform: translateY(-1px);
}

.step-tab:focus-visible {
  outline: 3px solid var(--home-accent);
  outline-offset: 3px;
}

.step-tab--active {
  background: var(--home-active-bg);
  border-color: var(--home-active-bg);
  color: var(--home-active-text);
}

.step-tab__number {
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  opacity: 0.8;
}

.step-tab__title {
  font-family: 'SpaceGrotesk', sans-serif;
  font-weight: 700;
  font-size: 2rem;
  line-height: 1.1;
}

.step-tab__teaser {
  font-size: 1rem;
  line-height: 1.45;
}

.step-panel {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
  margin-top: 16px;
}

.step-card {
  padding: 24px 26px;
  background: var(--kp-surface);
  border: 1px solid var(--home-border);
  border-radius: 16px;
  box-shadow: var(--kp-shadow-sm);
}

.step-card__title {
  margin: 0 0 8px;
  font-size: 1.2rem;
  font-weight: 700;
  line-height: 1.3;
  color: var(--kp-text-primary);
}

.step-card__text {
  margin: 0;
  font-size: 1rem;
  line-height: 1.6;
  color: var(--kp-text-primary);
}

.home-good-to-know {
  padding: 48px 0 64px;
}

.fact-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 28px;
  margin-top: 24px;
}

.fact {
  padding-top: 14px;
  border-top: 2px solid var(--home-accent);
}

.fact__title {
  margin: 0 0 8px;
  font-size: 1.05rem;
  font-weight: 700;
  line-height: 1.35;
  color: var(--kp-text-primary);
}

.fact__text {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.6;
  color: var(--kp-text-secondary);
}

.fact__text a {
  color: var(--home-accent);
  font-weight: 500;
}

.search-wrapper {
  position: relative;
  width: 100%;
  max-width: 680px;
}

.search-input-hero {
  width: 100%;
}

.search-input-hero :deep(.q-field__control) {
  background: var(--kp-surface);
  box-shadow: var(--kp-shadow-lg);
  border-radius: 28px;
  padding-left: 8px;
  height: 52px;
}

.search-input-hero :deep(.q-field__native),
.search-input-hero :deep(.q-field__input) {
  color: #0e1b33;
}

.search-input-hero :deep(.q-field__native::placeholder),
.search-input-hero :deep(.q-field__input::placeholder) {
  color: #7b8394;
  opacity: 1;
}

.search-input-hero :deep(.q-field__control:hover) {
  box-shadow: 0 8px 40px rgba(82, 40, 129, 0.16), 0 4px 12px rgba(0, 0, 0, 0.06);
}

.search-input-hero :deep(.q-field__append) {
  padding-left: 8px;
}

.search-input-hero .search-language-inline {
  margin-right: 4px;
  color: var(--kp-text-secondary);
}

// The focused field turns white (standout) in dark mode too, so keep the button dark.
.search-input-hero.q-field--focused .search-language-inline {
  color: #5a6478;
}

.suggestion-thumb {
  min-width: 48px !important;
}

.suggestion-thumb :deep(.q-avatar__content img) {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.results-list {
  border-radius: 16px;
  background: var(--kp-surface);
  box-shadow: var(--kp-shadow-lg);
  border: 1px solid rgba(82, 40, 129, 0.08);
}

.results-list :deep(.q-item__label--caption) {
  white-space: normal;
  overflow-wrap: anywhere;
}

.result-description {
  white-space: normal;
  overflow-wrap: anywhere;
}

@media (max-width: 600px) {
  .hero-section {
    padding: 24px 0 40px;
  }

  .hero-intro {
    font-size: 1rem;
  }

  .hero-search {
    gap: 10px;
    margin-top: 36px;
  }

  .hero-search-prompt {
    height: 48px;
  }

  .home-band {
    padding: 36px 16px 40px;
  }

  .step-tab {
    padding: 16px 18px;
  }

  .step-tab__title {
    font-size: 1.6rem;
  }
}
</style>
