# Pull Request

## What does this PR change?

<!-- One or two sentences: what and why. -->

## Which section(s) does it touch?

- [ ] Global (shell / theme / search / navigation)
- [ ] Dashboard / Kana / Kanji / Vocabulary / Grammar
- [ ] Reading / Listening / Stories / Quiz / JLPT Test
- [ ] Culture / Drive / Saved / Account / Settings
- [ ] Backend (`src/app/api`, `src/lib/server`) — ⚠️ see SECURITY.md
- [ ] Docs / CI / build only

## Checklist

- [ ] `bunx tsc --noEmit` passes
- [ ] `bun run build` passes (static export)
- [ ] Tested on mobile width (375px) as well as desktop
- [ ] No new first-paint bundle weight (study data stays lazy-loaded)
- [ ] No trackers / third-party requests added
- [ ] Auth/security layer untouched (or the change is discussed first)
- [ ] Screenshots or GIFs attached for UI changes

## Notes for the reviewer

<!-- Anything they should look at closely. -->
