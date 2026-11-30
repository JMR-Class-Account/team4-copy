import { colorsTuple, createTheme } from '@mantine/core'

/**
 * ─────────────────────────────────────────────
 *  BRAND COLOR — change this one line to rebrand
 * ─────────────────────────────────────────────
 * Every accent in the app (buttons, badges, icons, borders on hover,
 * grid lines in the background) reads from this value.
 */
export const BRAND_COLOR = '#16a34a'

/** Page background per color scheme. */
export const BACKGROUND = {
  light: '#e6e8eb', // light grey, not pure white
  dark: '#000000',
}

export const theme = createTheme({
  // Ten identical shades -> one flat tone everywhere, no matter which
  // shade a Mantine component asks for.
  colors: {
    brand: colorsTuple(BRAND_COLOR),
  },
  primaryColor: 'brand',
  autoContrast: true, // picks black/white text on filled brand backgrounds
  defaultRadius: 'md',
  headings: {
    fontWeight: '700',
  },
})

/** Overrides Mantine's body color so cards, vignette, etc. all follow it. */
export const cssVariablesResolver = () => {
  // Deeper shade of the brand green for TEXT on light backgrounds.
  const lightText = `color-mix(in srgb, ${BRAND_COLOR} 65%, black)`

  return {
    variables: {},
    light: {
      '--mantine-color-body': BACKGROUND.light,

      // "light" variant (badges, Practice Problems, light icons): soft tint + dark text
      '--mantine-color-brand-light': `color-mix(in srgb, ${BRAND_COLOR} 38%, white)`,
      '--mantine-color-brand-light-hover': `color-mix(in srgb, ${BRAND_COLOR} 28%, white)`,
      '--mantine-color-brand-light-color': lightText,

      // outline / subtle / links
      '--mantine-color-brand-outline': lightText,
      '--mantine-color-brand-text': lightText,
    },
    dark: {
    '--mantine-color-body': BACKGROUND.dark,
    '--mantine-color-brand-light': `color-mix(in srgb, ${BRAND_COLOR} 22%, black)`,
    '--mantine-color-brand-light-hover': `color-mix(in srgb, ${BRAND_COLOR} 32%, black)`,
    },
  }
}
