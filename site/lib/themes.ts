export interface Brand {
  name: string;
  /** Button colour, its hover and active shades, and the text on it. */
  light: [string, string, string, string];
  dark: [string, string, string, string];
}

export const brands: Brand[] = [
  {
    name: 'Indigo',
    light: ['#4f46e5', '#4338ca', '#3730a3', '#ffffff'],
    dark: ['#5b5ef0', '#4f46e5', '#4338ca', '#ffffff'],
  },
  {
    name: 'Forest',
    light: ['#17603a', '#114d2e', '#0c3b23', '#ffffff'],
    dark: ['#3fbf7a', '#5ad092', '#7addaa', '#04170c'],
  },
  {
    name: 'Clay',
    light: ['#b23a14', '#943010', '#77260c', '#ffffff'],
    dark: ['#f5835c', '#f89a79', '#fab197', '#260b02'],
  },
  {
    name: 'Ocean',
    light: ['#0b6480', '#085069', '#063e52', '#ffffff'],
    dark: ['#3db8d8', '#5fc7e2', '#84d5ea', '#02161d'],
  },
  {
    name: 'Rose',
    light: ['#b8195b', '#99144b', '#7b103c', '#ffffff'],
    dark: ['#f472a8', '#f78dba', '#f9a8cb', '#2a0514'],
  },
  {
    name: 'Graphite',
    light: ['#27272a', '#3f3f46', '#18181b', '#ffffff'],
    dark: ['#f4f4f5', '#e4e4e7', '#d4d4d8', '#09090b'],
  },
];

export type Corners = 'sharp' | 'default' | 'round';

const radii: Record<Corners, string[]> = {
  sharp: ['0', '0', '0', '0', '0', '0'],
  default: [],
  round: ['0.5rem', '0.75rem', '1rem', '1.25rem', '1.5rem', '2rem'],
};
const radiusNames = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'];

/** The CSS on show in the page, which is also the CSS that styles the page. */
export function themeCss(brand: Brand, corners: Corners): string {
  const block = ([base, hover, active, text]: Brand['light'], mode: 'light' | 'dark') => {
    const surface = mode === 'light' ? 'white' : 'black';
    const ink = mode === 'light' ? 'black' : 'white';
    const mix = (amount: number, other: string) =>
      `color-mix(in srgb, ${base} ${amount}%, ${other})`;
    return [
      `  --nixa-color-primary: ${base};`,
      `  --nixa-color-primary-hover: ${hover};`,
      `  --nixa-color-primary-active: ${active};`,
      `  --nixa-color-primary-fg: ${text};`,
      `  --nixa-color-primary-soft: ${mix(mode === 'light' ? 10 : 24, surface)};`,
      `  --nixa-color-primary-soft-fg: ${mix(mode === 'light' ? 85 : 60, ink)};`,
      `  --nixa-color-text-link: ${mode === 'light' ? base : mix(70, ink)};`,
      `  --nixa-color-ring: ${mix(70, 'transparent')};`,
    ];
  };
  const radius = radii[corners].map((value, i) => `  --nixa-radius-${radiusNames[i]}: ${value};`);
  return [
    ':root {',
    ...block(brand.light, 'light'),
    ...radius,
    '}',
    '',
    "[data-theme='dark'] {",
    ...block(brand.dark, 'dark'),
    '}',
  ].join('\n');
}
