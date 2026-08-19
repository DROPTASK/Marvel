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