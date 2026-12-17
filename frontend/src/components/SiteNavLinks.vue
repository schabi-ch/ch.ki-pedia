<template>
  <nav v-if="variant === 'home'" class="site-nav-home" :aria-label="$t('header.navLabel')">
    <q-btn v-for="link in links" :key="link.to" color="primary" :label="link.label" :to="link.to" rounded unelevated
      no-caps class="site-nav-home__btn" />
  </nav>

  <q-btn v-else-if="compact" round dense flat icon="menu" color="white" :aria-label="$t('header.navLabel')">
    <q-tooltip>{{ $t('header.navLabel') }}</q-tooltip>
    <q-menu auto-close anchor="bottom left" self="top left" class="site-nav-menu">
      <q-list separator style="min-width: 240px;">
        <q-item v-for="link in links" :key="link.to" clickable :to="link.to" active-class="site-nav-menu__active">
          <q-item-section>{{ link.label }}</q-item-section>
        </q-item>
      </q-list>
    </q-menu>
  </q-btn>

  <nav v-else class="site-nav-header" :aria-label="$t('header.navLabel')">
    <router-link v-for="link in links" :key="link.to" :to="link.to" class="site-nav-header__link">
      {{ link.label }}
    </router-link>
  </nav>
</template>

<script lang="ts">
import { computed, defineComponent, type PropType } from 'vue';
import { useI18n } from 'vue-i18n';
import { resolveCurrentBranding } from 'src/utils/branding';
import { SITE_NAV_LINKS } from 'src/utils/site-nav';

export default defineComponent({
  name: 'SiteNavLinks',

  props: {
    variant: {
      type: String as PropType<'header' | 'home'>,
      required: true,
    },
    // Header only: collapse the links into a menu button.
    compact: {
      type: Boolean,
      default: false,
    },
  },

  setup () {
    const { t } = useI18n({ useScope: 'global' });
    const { brandName } = resolveCurrentBranding();
    const links = computed(() => SITE_NAV_LINKS.map((link) => ({
      to: link.to,
      label: t(link.labelKey, { brandName }),
    })));

    return { links };
  },
});
</script>

<style lang="scss" scoped>
.site-nav-home {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 10px 12px;
  max-width: 1120px;
  margin: 8px auto 0;
}

.site-nav-home__btn {
  height: 44px;
  padding: 0 20px;
  font-family: 'SpaceGrotesk', sans-serif;
  font-size: 1.05rem;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.site-nav-header {
  display: flex;
  align-items: center;
  gap: 4px 24px;
  margin-left: 32px;
  white-space: nowrap;
}

.site-nav-header__link {
  color: rgba(255, 255, 255, 0.88);
  text-decoration: none;
  font-weight: 500;
  font-size: 0.95rem;
  padding: 8px 0;
  border-bottom: 2px solid transparent;
}

.site-nav-header__link:hover {
  color: #ffffff;
}

.site-nav-header__link.router-link-active {
  color: #ffffff;
  border-bottom-color: #d3c6e1;
}

.site-nav-header__link:focus-visible {
  outline: 2px solid #ffffff;
  outline-offset: 4px;
  border-radius: 2px;
}

.site-nav-menu {
  border-radius: 16px;
  background: var(--kp-surface);
  color: inherit;
  box-shadow: var(--kp-shadow-lg);
}

.site-nav-menu__active {
  background: rgba(82, 40, 129, 0.06);
  color: var(--q-primary);
}
</style>
