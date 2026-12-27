# Frogicornz Starter: instructions for AI coding agents

This project uses the free Frogicornz Starter components. Web components live in `web/src/components` (React + Tailwind); React Native components in `mobile/src/components`.

- Use these components before writing custom markup. If the Frogicornz MCP server is connected (`npx -y @frogicornz/mcp`), call `get_design_rules` once, then `search_components` / `get_component` for exact props.
- Only use kit tokens for color, spacing and radius (`bg-surface`, `text-muted`, `border-border`, `bg-accent text-on-accent`, `rounded-card`, `h-control-md`). No hex colors or default Tailwind palette classes.
- One primary `Button` per view; destructive actions use `variant="danger"`.
- Status uses `Badge` text, never color alone. Problems that need action use `Alert`.
- Every field has a visible `label`; icon-only buttons need an accessible name.
- React Native: wrap the app in `ThemeProvider`.
- The Starter has 30 components. Invoice line items, money fields, data tables, kanban, calendar, charts, the other 20 business components and 18 page blocks are in the full kit: https://frogicornz.com
