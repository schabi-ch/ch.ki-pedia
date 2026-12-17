// Where the info links ("Was ist ki-pedia?" / "ki-pedia im Unterricht") are
// shown. Switch this single value to move them:
//   'header' – in the top bar on every page (a menu icon on narrow screens)
//   'home'   – as buttons at the top right of the start page
export type SiteNavPlacement = 'header' | 'home';

export const SITE_NAV_PLACEMENT: SiteNavPlacement = 'home';

export const SITE_NAV_LINKS = [
  { to: '/about', labelKey: 'homeButtons.whatIs' },
  { to: '/education', labelKey: 'homeButtons.inClass' },
] as const;
