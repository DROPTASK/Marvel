# Marvel India — Site Plan

## 1. Design language
- **Palette**: `--bg-black: #0a0a0a`, `--bg-black-2: #141414`, `--red-primary: #b3121b`, `--red-glow: #e0141d`, `--gold-accent: #d4af37` (reserve for Infinity Stones / legendary items only), `--text-white: #f2f2f2`, `--text-muted: #9a9a9a`.
- **Shape system**: everything reads as a **lined parallelogram**. Cards, nav tabs, buttons, badges are skewed rectangles (`clip-path: polygon(4% 0, 100% 0, 96% 100%, 0 100%)`), un-skew inner text with a counter-transform. Section dividers are thin diagonal red lines (1–2px) on black, like a HUD.
- **Motion**: hover = red glow + slight skew increase; page transitions = diagonal wipe.

## 2. Pages / Tabs (top nav)
1. **Home** — hero banner, phase highlights, "on this day in MCU history"
2. **Characters** — grid + filters (alignment, species, team, status), → `/characters/:slug`
3. **Movies & Shows** — grouped by Saga/Phase, timeline of release, → `/media/:slug`
4. **Earth's Timeline** — in-universe chronological scroll (Big Bang → Secret Wars), era markers
5. **Doomsday** — casualty tracker: deaths, snap victims, resurrections, current alive/dead board
6. **Relation Map** — interactive force-graph of relationships (family/team/rivalry/romance)
7. **Actors** — real-world cast, → `/actors/:slug`, shows recasts & multi-role actors
8. **Teams & Organizations** — Avengers, Hydra, SHIELD, etc., roster over time
9. **Multiverse** — universes/realities, variant groups (e.g. all Spider-Man variants)
10. **Search** — global, matches slug or name (`/search?q=`), instant redirect if exact slug match

## 3. URL scheme
- `/characters/bucky-barnes`
- `/media/captain-america-winter-soldier`
- `/actors/sebastian-stan`
- `/teams/avengers`
- `/multiverse/earth-616`
- Slug = lowercase, hyphenated, unique per entity type — this is your "search simply by name/slash" pattern.

## 4. File tree (React, multi-file JSX)
```
src/
  main.jsx
  App.jsx
  router.jsx
  api/
    client.js              // fetch wrapper, base URL config
    characters.js
    media.js
    actors.js
    teams.js
    events.js
    relations.js
    search.js
  data/                     // mock JSON, mirrors DB shape, used until backend is live
    characters.mock.json
    media.mock.json
    actors.mock.json
  pages/
    HomePage.jsx
    CharactersPage.jsx
    CharacterDetailPage.jsx
    MoviesPage.jsx
    MediaDetailPage.jsx
    TimelinePage.jsx
    DoomsdayPage.jsx
    RelationMapPage.jsx
    ActorsPage.jsx
    ActorDetailPage.jsx
    TeamsPage.jsx
    TeamDetailPage.jsx
    MultiversePage.jsx
    SearchPage.jsx
    NotFoundPage.jsx
  components/
    layout/
      NavBar.jsx
      TabNav.jsx           // parallelogram tab buttons
      Footer.jsx
      ParallelogramPanel.jsx  // reusable skewed-card wrapper
      DiagonalDivider.jsx
    characters/
      CharacterCard.jsx
      CharacterGrid.jsx
      CharacterFilters.jsx
      AliasList.jsx
      StatusBadge.jsx       // alive/dead/snapped/resurrected pill
    movies/
      MediaCard.jsx
      PhaseGroup.jsx
      SagaBanner.jsx
    timeline/
      TimelineAxis.jsx
      TimelineEvent.jsx
      EraMarker.jsx
    doomsday/
      DeathCard.jsx
      SnapVictimsList.jsx
      ResurrectionTag.jsx
      StatusBoard.jsx
    relations/
      RelationGraph.jsx     // svg/d3 force layout
      RelationNode.jsx
      RelationEdgeLegend.jsx
    actors/
      ActorCard.jsx
      PortrayalTimeline.jsx  // shows recasts across media
    teams/
      TeamCard.jsx
      RosterTimeline.jsx
    shared/
      SearchBar.jsx
      Tag.jsx
      Loader.jsx
      ParallelogramButton.jsx
  styles/
    theme.css               // CSS variables
    shapes.css               // clip-path parallelogram classes
    global.css
  hooks/
    useEntity.js             // generic fetch-by-slug hook
    useSearch.js
    useRelationGraph.js
  utils/
    slugify.js
```

## 5. Component notes
- `ParallelogramPanel.jsx` — single source of truth for the skew shape; every card/tab/badge composes this so the whole site stays visually consistent.
- `useEntity('characters', slug)` — one hook powers CharacterDetailPage, MediaDetailPage, ActorDetailPage, TeamDetailPage by just swapping the resource name; keeps API calls uniform with the schema below.
- `RelationGraph.jsx` — feed it `relationships` rows directly (being_a_id, being_b_id, relationship_type) as edges and `beings` as nodes; color edges by type (family=gold, romance=red, rivalry=grey-red, team=white).
- `StatusBadge` / `DeathCard` — driven by the `status_changes` table so a character's badge always reflects their *latest* status_changes row, not a static field.
