# Frogicornz Starter

Free, open-source UI components for business apps, for **React + Tailwind** and **React Native**, with design tokens in the Ledger style. MIT licensed.

[Live demo](https://frogicornz.com/demo/web/) · [Website](https://frogicornz.com) · [Free MCP server](https://www.npmjs.com/package/@frogicornz/mcp)

## What's included

30 components on each platform, sharing one set of design tokens.

**Both platforms:** Button · Input · Textarea · Select · Checkbox · Switch · RadioGroup · Badge · Card · Alert · Avatar · Skeleton · Progress · Tabs · EmptyState · Table · Dialog · Toast · DatePicker · Pagination · SearchField · Menu · Accordion · SegmentedControl · Steps · QuantityInput · DetailList

**Web only:** Tooltip · Breadcrumbs · Popover

**React Native only:** Hint · Header · Sheet

**Install with the shadcn CLI:** `npx shadcn@latest add https://frogicornz.com/r/button.json` ([setup](https://frogicornz.com/shadcn/))

The Starter uses the Ledger style, which passes 4.5:1 text contrast, and the components support keyboard use and screen readers. The full kit adds four more tested styles: Linen, Night shift, Mint and Studio.

## Preview the other styles

![The same invoice dashboard in five styles: Ledger, Linen, Night shift, Mint and Studio](https://frogicornz.com/styles.jpg)

The Starter includes **Ledger**. Try the other four in the live demo: [Linen](https://frogicornz.com/demo/web/?theme=linen) · [Night shift](https://frogicornz.com/demo/web/?theme=night) · [Mint](https://frogicornz.com/demo/web/?theme=mint) · [Studio](https://frogicornz.com/demo/web/?theme=studio). They come with the [full kit](https://frogicornz.com).

## Web (React + Tailwind)

1. Install `react`, `react-dom` and `tailwindcss@3`.
2. Copy `web/src/components` and `packages/tokens` into your app.
3. Tailwind config:
   ```js
   module.exports = {
     presets: [require('./packages/tokens/dist/tailwind-preset.cjs')],
     content: ['./src/**/*.{ts,tsx}'],
   };
   ```
4. In your global CSS, before the Tailwind directives: `@import './packages/tokens/dist/tokens.css';`
5. Set the style: `<html data-theme="ledger">`.

```tsx
import { Button, Card, Badge } from "./components";

<Card>
  <Badge tone="success">Paid</Badge>
  <Button>Send invoice</Button>
</Card>
```

## React Native (Expo)

1. Copy `mobile/src` and `packages/tokens` into your app (keep `packages/tokens` two folders above `theme.tsx`, or fix the import path at the top of `theme.tsx`).
2. Wrap your app: `<ThemeProvider theme="ledger">…</ThemeProvider>`.
3. Import components from `./src`.

## Use it with your AI coding agent

Add the free MCP server so Claude Code, Cursor and others use the components and tokens correctly:

```
claude mcp add frogicornz -- npx -y @frogicornz/mcp
```

Copy `AGENTS.md` into your project root too.

## Want the full kit?

The full Frogicornz kit adds four more styles, 20 more components on each platform and 18 full page blocks: the parts business apps need most, like invoice line items with tax, money fields, sortable data tables with bulk actions, kanban, calendar, charts, pricing tables, settings pages, sign-in, command palette, plus ready dashboard, invoice, billing and settings pages. **$99 once, lifetime updates:** [frogicornz.com](https://frogicornz.com)

## License

MIT, Copyright (c) 2026 Band Hollow. The full kit is sold separately under its own license.
