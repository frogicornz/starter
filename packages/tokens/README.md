# @frogicornz/tokens

One source of truth (`src/tokens.json`) for both Frogicornz kits. Run `npm run build` after any change; the build also checks that every theme's text colors pass 4.5:1 contrast and fails if one doesn't.

## Style

The Starter includes the `ledger` style. The full kit adds four more tested styles (Linen, Night shift, Mint, Studio): https://frogicornz.com

## Web (React + Tailwind)

```js
// tailwind.config.js
module.exports = { presets: [require('@frogicornz/tokens/tailwind-preset')] };
```
```css
@import '@frogicornz/tokens/tokens.css';
```
Pick a theme with `<html data-theme="ledger">`. Classes: `bg-accent`, `text-on-accent`, `text-muted`, `border-border`, `rounded-button`, `rounded-card`, `h-control-md`, `shadow-md`, `duration-base`, `ease-standard`, `font-heading`, `max-w-page`.

## Mobile (React Native)

```js
import { getTheme, tokens } from '@frogicornz/tokens/native';
const theme = getTheme('ledger');
// theme.color.accent, theme.buttonRadius, tokens.space[4], tokens.fontSize.base
```

## Base rules (from the 50-site survey)

Body 14–16px · weights 400/500 · line height ~1.4 · 4px spacing grid · controls 32/36/44px · corners 4–8px · two shadows · motion 150–300ms with an ease curve.
