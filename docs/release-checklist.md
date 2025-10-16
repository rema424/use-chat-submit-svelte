# Release Checklist

## 1. Repository Prep

- [ ] Confirm README and CHANGELOG are up to date
- [ ] Finalize `package.json` metadata (`name`, `version`, `homepage`, `repository`, `bugs`, `author`)
- [ ] Double-check `LICENSE` includes both the upstream author and this fork
- [ ] Refresh `demo/demo.gif` if the UI changed

## 2. Quality Gates

- [ ] `pnpm install`
- [ ] `pnpm lint`
- [ ] `pnpm check`
- [ ] `pnpm test`
- [ ] `pnpm build`
- [ ] `npm pack` and inspect the tarball (dist contents + type definitions)

## 3. Versioning

- [ ] `npm version <patch|minor|major>`
- [ ] Add the new entry to `CHANGELOG.md`
- [ ] Create the corresponding `git tag`

## 4. Publish & Announce

- [ ] `pnpm publish --access public`
- [ ] Draft GitHub Release notes
- [ ] Update README badges (npm version, bundle size, etc.)

## 5. Communication

- [ ] Open an Issue or Discussion in `catnose99/use-chat-submit` announcing the Svelte port release
- [ ] Share the release with the Svelte community (Discord, X, Mastodon, …) if appropriate
- [ ] Review the Issue templates / Discussions for support pathways

## 6. Upkeep

- [ ] Provide Bug Report & Feature Request templates
- [ ] Evaluate adding Renovate/Dependabot for dependency updates
- [ ] Capture follow-up roadmap items in Issues or Projects

### Message Template for the Original Author

```
Hi catnose99,

I forked use-chat-submit to provide a Svelte 5 port that keeps the IME-safe submit
experience. The package name is `use-chat-submit-svelte` and the repository lives at
https://github.com/rema424/use-chat-submit-svelte.

The port preserves your MIT license notice and links back to the original project.
If you have any concerns or would like to co-maintain / receive credits in a specific
way, please let me know. Thank you for creating the original library!

— <your name>
```
