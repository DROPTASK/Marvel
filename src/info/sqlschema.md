-- =========================================================
-- MARVEL INDIA — MASTER SCHEMA (PostgreSQL flavored)
-- Every "being" (hero, villain, side character, AI, cosmic
-- entity, symbiote...) is one row in `beings`, no matter how
-- minor. Everything else links back to that.
-- =========================================================

-- ---------- 1. UNIVERSES / MULTIVERSE ----------
CREATE TABLE universes (
    id              SERIAL PRIMARY KEY,
    code            VARCHAR(20) UNIQUE NOT NULL,   -- 'Earth-616', 'Earth-199999'
    name            VARCHAR(120) NOT NULL,
    is_primary_mcu  BOOLEAN DEFAULT FALSE,
    description     TEXT
);

-- groups a "concept" character across universes, e.g. all Spider-Man variants
CREATE TABLE variant_groups (
    id              SERIAL PRIMARY KEY,
    concept_name    VARCHAR(150) NOT NULL,          -- 'Spider-Man', 'Doctor Doom'
    description     TEXT
);

-- ---------- 2. CORE ENTITY: BEINGS ----------
CREATE TABLE beings (
    id              SERIAL PRIMARY KEY,
    slug            VARCHAR(150) UNIQUE NOT NULL,   -- url/search key: 'bucky-barnes'
    primary_name    VARCHAR(150) NOT NULL,
    being_type      VARCHAR(30) NOT NULL DEFAULT 'organic',
                    -- organic | synthetic | ai | cosmic | symbiote | undead | other
    alignment       VARCHAR(20),                    -- hero | villain | anti-hero | neutral
    gender          VARCHAR(30),
    birth_date_display VARCHAR(60),                 -- free text, dates in MCU are messy
    universe_id     INT REFERENCES universes(id),
    variant_group_id INT REFERENCES variant_groups(id), -- NULL if not a multiverse variant
    is_fictional_within_mcu BOOLEAN DEFAULT FALSE,   -- e.g. in-universe comic book characters
    summary         TEXT,
    created_at      TIMESTAMP DEFAULT now(),
    updated_at      TIMESTAMP DEFAULT now()
);
CREATE INDEX idx_beings_slug ON beings(slug);
CREATE INDEX idx_beings_name ON beings(primary_name);

-- Aliases / codenames / personas (Bucky -> Winter Soldier -> White Wolf)
CREATE TABLE identities (
    id              SERIAL PRIMARY KEY,
    being_id        INT REFERENCES beings(id) ON DELETE CASCADE,
    alias_name      VARCHAR(150) NOT NULL,
    identity_type   VARCHAR(30) DEFAULT 'codename',  -- civilian | superhero | supervillain | codename | title
    is_primary      BOOLEAN DEFAULT FALSE,
    first_used_event_id INT,   -- FK added after events table
    description     TEXT
);

-- ---------- 3. SPECIES ----------
CREATE TABLE species (
    id              SERIAL PRIMARY KEY,
    name            VARCHAR(100) UNIQUE NOT NULL,   -- Human, Asgardian, Kree, Symbiote...
    homeworld       VARCHAR(100),
    description     TEXT
);
CREATE TABLE being_species (
    being_id        INT REFERENCES beings(id) ON DELETE CASCADE,
    species_id      INT REFERENCES species(id) ON DELETE CASCADE,
    is_primary      BOOLEAN DEFAULT TRUE,
    PRIMARY KEY (being_id, species_id)
);

-- ---------- 4. LOCATIONS ----------
CREATE TABLE locations (
    id              SERIAL PRIMARY KEY,
    slug            VARCHAR(150) UNIQUE NOT NULL,
    name            VARCHAR(150) NOT NULL,
    location_type   VARCHAR(30),        -- planet | city | realm | facility | dimension | ship
    parent_location_id INT REFERENCES locations(id),
    universe_id     INT REFERENCES universes(id),
    description     TEXT
);
CREATE TABLE being_locations (
    id              SERIAL PRIMARY KEY,
    being_id        INT REFERENCES beings(id) ON DELETE CASCADE,
    location_id     INT REFERENCES locations(id) ON DELETE CASCADE,
    relationship_type VARCHAR(30),      -- birthplace | residence | base | destroyed_home
    start_date_display VARCHAR(60),
    end_date_display   VARCHAR(60)
);

-- ---------- 5. MEDIA (movies / shows) ----------
CREATE TABLE sagas_phases (
    id              SERIAL PRIMARY KEY,
    name            VARCHAR(100) NOT NULL,          -- 'Phase 1', 'Multiverse Saga'
    order_index     INT,
    start_date      DATE,
    end_date        DATE,
    description     TEXT
);

CREATE TABLE media (
    id              SERIAL PRIMARY KEY,
    slug            VARCHAR(150) UNIQUE NOT NULL,
    title           VARCHAR(200) NOT NULL,
    media_type      VARCHAR(20) NOT NULL,           -- movie | series | short | special
    release_date    DATE,
    saga_phase_id   INT REFERENCES sagas_phases(id),
    runtime_minutes INT,
    in_universe_start_display VARCHAR(60),
    in_universe_end_display   VARCHAR(60),
    director        VARCHAR(150),
    synopsis        TEXT
);

CREATE TABLE appearances (
    id              SERIAL PRIMARY KEY,
    being_id        INT REFERENCES beings(id) ON DELETE CASCADE,
    media_id        INT REFERENCES media(id) ON DELETE CASCADE,
    identity_id     INT REFERENCES identities(id),   -- which persona appears (nullable)
    role_type       VARCHAR(20) DEFAULT 'main',
                    -- main | supporting | cameo | mentioned | archive_footage | post_credit
    screen_time_minutes INT,
    UNIQUE(being_id, media_id, identity_id)
);

-- ---------- 6. ACTORS & PORTRAYALS ----------
CREATE TABLE actors (
    id              SERIAL PRIMARY KEY,
    slug            VARCHAR(150) UNIQUE NOT NULL,
    full_name       VARCHAR(150) NOT NULL,
    birth_date      DATE,
    nationality     VARCHAR(80),
    bio             TEXT
);

-- The key join: actor <-> being <-> media, allows recasts and
-- one actor playing multiple characters, and one character
-- played by multiple actors (young variant, recast, stunt double).
CREATE TABLE portrayals (
    id              SERIAL PRIMARY KEY,
    actor_id        INT REFERENCES actors(id) ON DELETE CASCADE,
    being_id        INT REFERENCES beings(id) ON DELETE CASCADE,
    identity_id     INT REFERENCES identities(id),
    media_id        INT REFERENCES media(id) ON DELETE CASCADE,
    portrayal_type  VARCHAR(20) DEFAULT 'live_action',
                    -- live_action | voice | motion_capture | stunt | young_variant | archive | suit_only
    is_recast       BOOLEAN DEFAULT FALSE,
    notes           TEXT
);

-- ---------- 7. TEAMS / ORGANIZATIONS ----------
CREATE TABLE organizations (
    id              SERIAL PRIMARY KEY,
    slug            VARCHAR(150) UNIQUE NOT NULL,
    name            VARCHAR(150) NOT NULL,
    org_type        VARCHAR(30),        -- hero_team | villain_org | government | corporation | other
    headquarters_location_id INT REFERENCES locations(id),
    founded_display VARCHAR(60),
    disbanded_display VARCHAR(60),
    description     TEXT
);

CREATE TABLE memberships (
    id              SERIAL PRIMARY KEY,
    being_id        INT REFERENCES beings(id) ON DELETE CASCADE,
    organization_id INT REFERENCES organizations(id) ON DELETE CASCADE,
    role            VARCHAR(100),
    is_founder      BOOLEAN DEFAULT FALSE,
    joined_display  VARCHAR(60),
    left_display    VARCHAR(60),
    still_member    BOOLEAN DEFAULT TRUE
);

-- ---------- 8. EVENTS (battles, deaths, snaps, weddings...) ----------
CREATE TABLE timeline_eras (
    id              SERIAL PRIMARY KEY,
    name            VARCHAR(120) NOT NULL,   -- 'Big Bang', 'Age of Ultron era', 'Blip'
    order_index     INT,
    start_display   VARCHAR(60),
    end_display     VARCHAR(60),
    description     TEXT
);

CREATE TABLE events (
    id              SERIAL PRIMARY KEY,
    slug            VARCHAR(150) UNIQUE NOT NULL,
    title           VARCHAR(200) NOT NULL,
    event_type      VARCHAR(30),        -- battle | death | snap | resurrection | transformation | wedding | betrayal | founding | other
    era_id          INT REFERENCES timeline_eras(id),
    event_date_display VARCHAR(60),
    media_id        INT REFERENCES media(id),   -- where it was depicted
    universe_id     INT REFERENCES universes(id),
    location_id     INT REFERENCES locations(id),
    significance_level SMALLINT DEFAULT 1,  -- 1-5, for filtering major vs minor events
    description     TEXT
);

ALTER TABLE identities
    ADD CONSTRAINT fk_identity_first_event
    FOREIGN KEY (first_used_event_id) REFERENCES events(id);

CREATE TABLE event_participants (
    id              SERIAL PRIMARY KEY,
    event_id        INT REFERENCES events(id) ON DELETE CASCADE,
    being_id        INT REFERENCES beings(id) ON DELETE CASCADE,
    participation_role VARCHAR(30),  -- combatant | victim | cause | witness | rescuer | orchestrator
    outcome         TEXT
);

-- ---------- 9. STATUS / DOOMSDAY TRACKING ----------
-- Full life-status history per being; "current status" = latest row by effective_date
CREATE TABLE status_changes (
    id              SERIAL PRIMARY KEY,
    being_id        INT REFERENCES beings(id) ON DELETE CASCADE,
    event_id        INT REFERENCES events(id),
    status          VARCHAR(30) NOT NULL,
                    -- alive | deceased | snapped_dusted | resurrected | de_aged | possessed | brainwashed | missing | unknown
    effective_display VARCHAR(60),
    is_permanent    BOOLEAN DEFAULT FALSE,
    notes           TEXT,
    created_at      TIMESTAMP DEFAULT now()
);
CREATE INDEX idx_status_being ON status_changes(being_id);

-- ---------- 10. RELATIONSHIPS (for the relation map graph) ----------
CREATE TABLE relationships (
    id              SERIAL PRIMARY KEY,
    being_a_id      INT REFERENCES beings(id) ON DELETE CASCADE,
    being_b_id      INT REFERENCES beings(id) ON DELETE CASCADE,
    relationship_type VARCHAR(30) NOT NULL,
                    -- parent | child | sibling | spouse | romantic_partner | mentor | student
                    -- ally | rival | enemy | friend | creator | creation | clone_of | variant_of | teammate
    is_mutual       BOOLEAN DEFAULT TRUE,
    start_event_id  INT REFERENCES events(id),
    end_event_id    INT REFERENCES events(id),
    notes           TEXT,
    CHECK (being_a_id <> being_b_id)
);
CREATE INDEX idx_rel_a ON relationships(being_a_id);
CREATE INDEX idx_rel_b ON relationships(being_b_id);

-- ---------- 11. POWERS / ABILITIES ----------
CREATE TABLE powers_abilities (
    id              SERIAL PRIMARY KEY,
    name            VARCHAR(100) UNIQUE NOT NULL,
    category        VARCHAR(30),   -- physical | mental | magical | technological | cosmic
    description     TEXT
);
CREATE TABLE being_powers (
    id              SERIAL PRIMARY KEY,
    being_id        INT REFERENCES beings(id) ON DELETE CASCADE,
    power_id        INT REFERENCES powers_abilities(id) ON DELETE CASCADE,
    power_source     VARCHAR(100),   -- 'Super Soldier Serum', 'Arc Reactor', 'Odinforce'
    proficiency_level SMALLINT,      -- 1-5
    acquired_event_id INT REFERENCES events(id)
);

-- ---------- 12. ITEMS / ARTIFACTS ----------
CREATE TABLE items_artifacts (
    id              SERIAL PRIMARY KEY,
    slug            VARCHAR(150) UNIQUE NOT NULL,
    name            VARCHAR(150) NOT NULL,
    item_type       VARCHAR(30),    -- weapon | infinity_stone | tech | mystical | vehicle | suit
    origin_universe_id INT REFERENCES universes(id),
    description     TEXT
);
CREATE TABLE being_items (
    id              SERIAL PRIMARY KEY,
    being_id        INT REFERENCES beings(id) ON DELETE CASCADE,
    item_id         INT REFERENCES items_artifacts(id) ON DELETE CASCADE,
    relationship_type VARCHAR(20),  -- owner | wielder | creator | destroyer | thief
    start_event_id  INT REFERENCES events(id),
    end_event_id    INT REFERENCES events(id)
);

-- ---------- 13. GENERIC TAGGING (flexible extension point) ----------
CREATE TABLE tags (
    id              SERIAL PRIMARY KEY,
    name            VARCHAR(60) UNIQUE NOT NULL
);
CREATE TABLE being_tags (
    being_id        INT REFERENCES beings(id) ON DELETE CASCADE,
    tag_id          INT REFERENCES tags(id) ON DELETE CASCADE,
    PRIMARY KEY (being_id, tag_id)
);
CREATE TABLE media_tags (
    media_id        INT REFERENCES media(id) ON DELETE CASCADE,
    tag_id          INT REFERENCES tags(id) ON DELETE CASCADE,
    PRIMARY KEY (media_id, tag_id)
);

-- ---------- 14. SEARCH VIEW (powers the slug/name search bar) ----------
CREATE VIEW search_index AS
SELECT b.id AS entity_id, 'character' AS entity_kind, b.slug, b.primary_name AS name
FROM beings b
UNION ALL
SELECT i.id, 'identity', b.slug, i.alias_name
FROM identities i JOIN beings b ON b.id = i.being_id
UNION ALL
SELECT m.id, 'media', m.slug, m.title FROM media m
UNION ALL
SELECT a.id, 'actor', a.slug, a.full_name FROM actors a
UNION ALL
SELECT o.id, 'organization', o.slug, o.name FROM organizations o;

-- =========================================================
-- NOTES
-- - Every table above traces back to `beings`, so any being
--   (even a one-scene side character) gets: identities,
--   species, appearances, portrayals, relationships, powers,
--   items, locations, status history — all optional/nullable,
--   so minor characters just have fewer filled rows.
-- - Multiverse variants: create separate `beings` rows per
--   universe, link them via `variant_group_id` to the same
--   variant_groups row (e.g. all Peter Parkers -> 'Spider-Man').
-- - Recast actors: multiple `portrayals` rows share the same
--   being_id + different actor_id + is_recast = true.
-- =========================================================
