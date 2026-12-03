# Releasing Glide Card

Every release shows up as an update in HACS for every user, so release when there's something worth updating for.

## Cadence

- Collect fixes and features on `main`, and release **every 1–2 weeks** (or when a feature is complete).
- Release right away only for a card that's broken for users, or a security fix.
- Avoid several releases on the same day. If a fix follows a release, fold it into the next one unless it's urgent.

## Checklist

1. `npm run typecheck && npm test`: everything passes.
2. The **Validate** (HACS) workflow on `main` is green: `gh run list --workflow validate.yml --limit 1`.
3. Bump the version in **both** places: `package.json` and `VERSION` in `src/glide-card.ts`.
4. `npm run build` (this rewrites `dist/glide-card.js`, which is committed).
5. Update the docs for anything new or changed (`docs/cards/*.md`, `docs/options.md`), plus README screenshots if the look changed (`npm run shots`).
6. Add the release to the top of `CHANGELOG.md`; for a minor or major release, update "What's new" in the README (keep the latest 2).
7. Commit as `<Area>: <what users notice>, vX.Y.Z`, then push.
8. `gh release create vX.Y.Z dist/glide-card.js --title vX.Y.Z --notes-file notes.md` (notes from the template below).
9. Check the release has `glide-card.js` attached, and that the demo workflow deployed (it runs on push when `src/` changes).

## Release notes template

```markdown
## <Headline: the one thing users will notice>

![<what the picture shows>](https://raw.githubusercontent.com/yshaish1/glide-card/main/docs/images/<image>)

**New**
- <feature: what it does for the user, and the option that turns it on (`option: value`)>

**Fixed**
- <what was wrong, as the user saw it, and what happens now>

**Changed**
- <anything that looks or works differently; say how to get the old behaviour back if possible>

Docs: <links to the card docs>
```

Write for users, not for code: say what they'll see or can now do. Add one image or GIF for anything visual, with an absolute `raw.githubusercontent.com` URL so it shows in HACS too.

## Versions

- **Patch** (0.22.1): fixes only.
- **Minor** (0.23.0): new cards, options or themes; nothing breaks.
- **Major** (1.0.0, 2.0.0): a milestone, or a change that breaks existing YAML (say so in **Changed**, with how to update).
