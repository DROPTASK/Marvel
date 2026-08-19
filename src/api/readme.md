# `src/api/` — Manual

This folder is the only place in the app that talks to the backend. Every
page and hook goes through here — nothing calls `fetch()` directly outside
of `client.js`. If you're adding a new endpoint, this doc tells you where
it goes and what shape to follow.

---

## 1. Files at a glance

| File | Wraps which schema tables | Used by |
|---|---|---|
| `client.js` | — (transport layer only) | every other file in this folder |
| `characters.js` | `beings`, `identities`, `appearances`, `portrayals`, `relationships`, `being_powers`, `being_items`, `status_changes`, `memberships` | CharactersPage, CharacterDetailPage |
| `media.js` | `media`, `sagas_phases`, `appearances` (reverse), `events` | MoviesPage, MediaDetailPage |
| `actors.js` | `actors`, `portrayals` | ActorsPage, ActorDetailPage |
| `teams.js` | `organizations`, `memberships` | TeamsPage, TeamDetailPage |
| `events.js` | `timeline_eras`, `events`, `event_participants`, `status_changes` (global), `universes`, `variant_groups` | TimelinePage, DoomsdayPage, MultiversePage |
| `relations.js` | `relationships` (self-referential) | RelationMapPage |
| `search.js` | `search_index` (view) | SearchBar, SearchPage |

Reference the site plan (§4 file tree) and the schema manual (§1–§15) for
the full rationale behind each table; this README only covers how the JS
layer is organized on top of them.

---

## 2. `client.js` — the only file that calls `fetch`

Everything funnels through four exports:

- `apiGet(path)` / `apiPost(path, body)` / `apiPatch(path, body)` / `apiDelete(path)`
- `toQueryString(params)` — drops `null`/`undefined`/`''` values automatically,
  so a resource function can pass its whole filter object straight through
  without manually pruning it first.
- `ApiError` — thrown on any non-2xx response or network failure; catch this
  in hooks (see `useEntity`) rather than a raw fetch rejection.
- `withMockFallback(liveCall, mockLoader)` — in dev, falls back to the
  mirrored JSON in `src/data/*.mock.json` if the live call throws. Never
  runs in production builds.

`API_BASE_URL` reads from `VITE_API_BASE_URL`, defaulting to `/api`. Point
it at the real backend when it exists — no other file needs to change.

---

## 3. Conventions every resource file follows

1. **One file per top-level entity**, matching the tab it powers
   (`characters.js` ↔ Characters tab, `teams.js` ↔ Teams & Organizations
   tab, etc.). If a new tab is added to the site plan, it gets a new file
   here, not a grab-bag added to an existing one.
2. **Function names are `get<Noun>` for reads.** `getCharacterBySlug`,
   `getTeamRoster`, `getEventParticipants`. Mutations (once the backend
   supports them) should be `create<Noun>` / `update<Noun>` / `delete<Noun>`.
3. **Slug-first, not ID-first.** Every public-facing lookup takes a `slug`
   (matching the URL scheme in the site plan §3), never a raw numeric ID,
   because the frontend never has the ID until after the first fetch.
4. **Junction tables are exposed from *both* sides**, matching how the
   schema manual describes `appearances` (§5) and `portrayals` (§6):
   - `characters.js#getCharacterAppearances(slug)` — being → media
   - `media.js#getMediaCast(slug)` — media → beings
   Same underlying rows, opposite direction, because the detail pages on
   each side need the join to point the other way.
5. **Status is never cached as a flat field.** `status_changes` is
   append-only (schema manual §9), so `getCharacterStatusHistory(slug)`
   returns the full ordered history and `getCharacterCurrentStatus(slug)`
   is just `history[0]` — never a separate "current status" column.
6. **Global/aggregate reads live in `events.js`.** The Doomsday status
   board and the Multiverse universe/variant-group lists aren't scoped to
   one being, so they don't belong in `characters.js` — they're grouped
   with `events.js` as the other "world data" module.
7. **Mock fallbacks** (`getMock<Noun>()`) exist only where a `.mock.json`
   file is present in `src/data/`. Not every resource has one yet — add
   the JSON first, then wire up the fallback export.

---

## 4. How the hooks layer uses this

- `hooks/useEntity.js` wraps `get<Noun>BySlug` generically — it's what lets
  `CharacterDetailPage`, `MediaDetailPage`, `ActorDetailPage`, and
  `TeamDetailPage` share one hook by just swapping which resource module's
  `getXBySlug` gets passed in.
- `hooks/useSearch.js` wraps `search.js#resolveSearch` and handles the
  instant-redirect-on-exact-match behavior described in the site plan §2.10.
- `hooks/useRelationGraph.js` wraps `relations.js#getRelationGraph`, or
  `buildGraphFromRows` when a page already has both `beings` and
  `relationships` loaded and wants to skip a second round trip.

A detail page is intentionally **not** one giant join — per schema manual
§15, it's assembled from several focused calls (identities, appearances,
portrayals, relationships, powers, items, status history) so each section
can load and render independently instead of blocking on one fragile query.

---

## 5. Adding a new endpoint — checklist

1. Does it describe one entity, or a relationship between two? That decides
   which file it goes in (see §3.1 above).
2. Does the schema table it reads have a `slug` column? If so, the function
   takes `slug`, not `id`.
3. Is it a junction table read from the "other side" of an existing
   function? Name it so the direction is obvious
   (`getMediaCast` vs. `getCharacterAppearances`, not two functions both
   called `getAppearances`).
4. Does it belong to an existing page's data needs, or a new tab? New tab →
   new file, following the same export shape as the others.
5. Add the query/mutation to the relevant file, keep `client.js` untouched
   unless you're changing transport behavior itself (auth headers, retry
   logic, base URL handling).
