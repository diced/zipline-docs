# Zipline docs

- Match the surrounding code and keep changes focused. If a fix gets long, look for a simpler approach before adding an abstraction.
- Check `src/components/ui` and the custom Fumadocs components in `src/layouts` first. Preserve existing behavior when restyling components.
- Prefer CSS, native browser behavior, and existing React patterns over adding `useEffect`. Respect reduced-motion preferences.
- Use official app icons when available and `@tabler/icons-react` for UI icons and fallbacks.
- Use pnpm. For UI changes, reuse a running dev server when available and check desktop and mobile in both themes. `pnpm build` includes formatting, lint, and type checks.

## Writing documentation

- Write directly to the reader. Use “Go to **Server Settings → Features**, enable **File Requests**, and click **Save**.” Avoid phrasing like “A super administrator can enable…” Mention a required role once as a prerequisite when it matters.
- Use plain language and exact UI labels. Skip slogans, filler, and lists of every available option.
- For configurable features, explain how to enable them and whether they're on by default. Link to the relevant settings for details.
- Check labels, defaults, routes, and examples against the Zipline app, source, or API schema. Keep examples short and use the same scenario throughout a guide.

## Adding documentation

- Start with the task someone needs to complete. Update an existing page when it fits. Give a distinct workflow its own guide. Skip release changes that don't affect how people use or configure Zipline.
- Follow a nearby `.mdx` page under `content/docs/(main)/`. Include `title` and `description` in the frontmatter. Check the section's `meta.json` before editing it. `...` already includes unlisted pages.
- When a screenshot helps, capture the actual Zipline UI with sample data. Save it in `public/img/docs/` and use descriptive alt text.
- Link related pages using paths like `/docs/guides/file-requests`. Preview the page, check the sidebar, links, and images, and run `pnpm build` for new pages.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
