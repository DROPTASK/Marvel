# Marvel India Database — Full Manual

This is the operating manual for `marvel_schema.sql`. It explains what every table is *for*, how it connects to every other table, and walks through real INSERT sequences so you can see the relationships in action rather than just in the abstract. Read it top to bottom once — the tables are introduced in the order you'd actually populate them for a new character.

---

## 1. The philosophy: `beings` is the spine

Every other table in this schema either **describes** a being, **connects two beings**, or **connects a being to something else** (media, item, location, event). Nothing stands alone. Before you insert anything else, the being has to exist.

`beings` holds the *person/entity itself*, stripped of context — not their codename, not their team, not their movies. Just: who are they, what kind of thing are they, which universe are they native to, what's their slug.

```sql
INSERT INTO beings (slug, primary_name, being_type, alignment, gender, birth_date_display, universe_id, summary)
VALUES ('bucky-barnes', 'James "Bucky" Barnes', 'organic', 'anti-hero', 'male',
        '1917', 1, 'WWII soldier, brainwashed assassin, eventual Avenger.');
```

That single row is now the anchor. Every table below references `beings.id` (here, say it comes back as `id = 42`) either directly or through a join table.

**Rule of thumb:** if you're ever unsure which table something belongs in, ask "does this describe the being itself, or does it describe a *relationship* the being has to something else?" Almost everything is the second kind — which is why the schema has so many junction tables.

---

## 2. `identities` — a being can wear many names

A being is one row; their codenames are many rows in `identities`, each pointing back with `being_id`. This is what lets Bucky be "Bucky Barnes" (civilian), "The Winter Soldier" (brainwashed assassin), and "White Wolf" (Wakandan title) — three identities, one being, one page.

```sql
INSERT INTO identities (being_id, alias_name, identity_type, is_primary, description) VALUES
 (42, 'Bucky Barnes', 'civilian', TRUE, 'Original identity before capture'),
 (42, 'Winter Soldier', 'codename', FALSE, 'Brainwashed HYDRA assassin persona'),
 (42, 'White Wolf', 'title', FALSE, 'Honorific given in Wakanda');
```

Why this matters downstream: `appearances`, `portrayals`, and `relationships` can all optionally reference a *specific identity*, not just the being. That's how you'd correctly say "Sebastian Stan portrayed the Winter Soldier identity in *Captain America: The Winter Soldier*" vs. "portrayed Bucky Barnes (civilian) in *Captain America: The First Avenger*" — same being, same actor, different identity, different film. Without the identities table you'd lose that nuance and every character would be flattened to one name forever.

`first_used_event_id` on `identities` links forward to the `events` table (once it exists) — e.g. the Winter Soldier identity's "first used" event is his HYDRA conditioning.

---

## 3. `species` and `being_species` — what kind of thing they are

`species` is a small reference table (Human, Asgardian, Kree, Symbiote, Frost Giant...). `being_species` is the junction, because some beings are hybrids or a being's species is genuinely ambiguous/contested — hence `is_primary` to mark the "main" one for display purposes while still storing others.

```sql
INSERT INTO species (name, homeworld) VALUES ('Human', 'Earth');
INSERT INTO being_species (being_id, species_id, is_primary) VALUES (42, 1, TRUE);
```

This table existing separately from `beings` (instead of a `species` text column on `beings`) is what lets you later run "show me every Kree character" as a clean join instead of a string match.

---

## 4. `universes` and `variant_groups` — the multiverse layer

`universes` is your reality table: Earth-616 (main comics), Earth-199999 (core MCU film continuity), Earth-838 (Illuminati world), etc. `beings.universe_id` says which reality a specific being-row is *native to*.

The multiverse gets interesting when the *same conceptual person* exists across realities — every universe's Spider-Man. You don't merge these into one row (they have different histories, deaths, relationships). Instead:

```sql
INSERT INTO universes (code, name, is_primary_mcu) VALUES
 ('Earth-199999', 'Sacred Timeline (MCU)', TRUE),
 ('Earth-96283', 'Andrew Garfield Spider-Man universe', FALSE),
 ('Earth-967', 'Tobey Maguire Spider-Man universe', FALSE);

INSERT INTO variant_groups (concept_name, description) VALUES
 ('Spider-Man', 'All variants of Peter Parker / Spider-Man across the multiverse');

-- three separate beings, one shared concept
INSERT INTO beings (slug, primary_name, being_type, universe_id, variant_group_id) VALUES
 ('peter-parker-mcu', 'Peter Parker', 'organic', 1, 1),
 ('peter-parker-garfield', 'Peter Parker', 'organic', 2, 1),
 ('peter-parker-maguire', 'Peter Parker', 'organic', 3, 1);
```

Now your Multiverse page can query `WHERE variant_group_id = 1` and get every Spider-Man ever, each with their own full independent history, while the `variant_groups` row is what visually clusters them together as "the same person, different timeline."

The same pattern handles Doctor Strange variants, Doom variants, and eventually Kang variants (of which there are famously dozens) — you never need a schema change, just more `beings` rows sharing a `variant_group_id`.

---

## 5. `media`, `sagas_phases`, and `appearances` — what they showed up in

`sagas_phases` is a small ordering table (Phase 1, Phase 2, ... Multiverse Saga) so `media` rows can be grouped and sorted correctly on the Movies page without hardcoding phase logic in the frontend.

```sql
INSERT INTO sagas_phases (name, order_index) VALUES ('Phase 1', 1), ('Infinity Saga', 0);

INSERT INTO media (slug, title, media_type, release_date, saga_phase_id, director) VALUES
 ('captain-america-first-avenger', 'Captain America: The First Avenger', 'movie', '2011-07-22', 1, 'Joe Johnston'),
 ('captain-america-winter-soldier', 'Captain America: The Winter Soldier', 'movie', '2014-04-04', 1, 'Anthony & Joe Russo');
```

`appearances` is the junction that says "this being showed up in this media, as this identity, with this level of involvement":

```sql
INSERT INTO appearances (being_id, media_id, identity_id, role_type) VALUES
 (42, 1, 43, 'main'),        -- Bucky Barnes identity in First Avenger
 (42, 2, 44, 'main');        -- Winter Soldier identity in Winter Soldier
```

This is the table your Character Detail page queries to build a filmography, and the one your Movie Detail page queries in reverse to build a cast list. Same rows, two directions.

---

## 6. `actors` and `portrayals` — bridging fiction and reality

`actors` is real people. `portrayals` is the three-way junction between `actors`, `beings` (optionally a specific `identity_id`), and `media` — deliberately its own table rather than a column on `appearances`, because casting is a genuinely separate fact from "did this character appear in this film."

```sql
INSERT INTO actors (slug, full_name, birth_date, nationality) VALUES
 ('sebastian-stan', 'Sebastian Stan', '1982-08-13', 'Romanian-American');

INSERT INTO portrayals (actor_id, being_id, identity_id, media_id, portrayal_type, is_recast) VALUES
 (1, 42, 43, 1, 'live_action', FALSE),   -- Stan as Bucky Barnes in First Avenger
 (1, 42, 44, 2, 'live_action', FALSE);   -- Stan as Winter Soldier in Winter Soldier
```

Three scenarios this table exists specifically to handle:

- **Recast**: same being, same identity, two different `actor_id` rows across different `media_id`, with `is_recast = TRUE` on the later one.
- **One actor, many characters**: query `portrayals WHERE actor_id = X` — an actor could have rows for a main role and any cameo role, all under one `actors` row.
- **Voice-only / motion-capture / stunt**: `portrayal_type` distinguishes a mo-cap performance from a straight live-action portrayal, without separate tables.

---

## 7. `organizations` and `memberships` — teams over time

`organizations` covers hero teams, villain orgs, agencies, companies. `memberships` is the junction, and it's time-aware — `joined_display`/`left_display`/`still_member` mean a team's roster isn't a fixed list, it's a queryable history.

```sql
INSERT INTO organizations (slug, name, org_type) VALUES ('avengers', 'Avengers', 'hero_team');

INSERT INTO memberships (being_id, organization_id, role, is_founder, joined_display) VALUES
 (42, 1, 'Field Agent', FALSE, 'Avengers: Infinity War era');
```

To answer "who was on the Avengers roster during a specific era," filter `memberships` by `joined_display`/`left_display` overlapping that window — the schema supports it, the query logic lives in your API layer.

---

## 8. `timeline_eras` and `events` — the connective tissue for everything time-based

This is the most important relational hub after `beings` itself. `timeline_eras` gives you the big buckets for the Earth's Timeline page (Big Bang, Age of Ultron era, The Blip, Post-Endgame). `events` is every discrete *thing that happened* — a battle, a death, a wedding, a founding.

```sql
INSERT INTO timeline_eras (name, order_index) VALUES ('The Blip', 6);

INSERT INTO events (slug, title, event_type, era_id, media_id, significance_level, description) VALUES
 ('the-snap', 'The Snap', 'snap', 6, NULL, 5, 'Thanos eliminates half of all life using the Infinity Gauntlet.');
```

Once an event exists, it becomes the thing that *other* tables point to as their "why"/"when":

- `identities.first_used_event_id` — when a codename started being used
- `relationships.start_event_id` / `end_event_id` — when a friendship turned into a rivalry
- `being_powers.acquired_event_id` — when a power was gained
- `being_items.start_event_id` / `end_event_id` — when someone picked up or lost an item
- `status_changes.event_id` — the event that caused a death/resurrection

This is deliberate: instead of every table having its own scattered date logic, they all point at `events`, and `events` is the one place that knows *when* and *in which media* something happened. Change an event's date once, and every table that references it is automatically correct.

`event_participants` records who was involved and how:

```sql
INSERT INTO event_participants (event_id, being_id, participation_role, outcome) VALUES
 (1, 42, 'combatant', 'survived, later restored by Hulk snap');
```

---

## 9. `status_changes` — the Doomsday page's entire data source

Never store "is this character alive" as a single column on `beings` — status changes over the story, sometimes repeatedly (dusted, then un-dusted; killed, then resurrected by magic). `status_changes` is an append-only history; the *current* status is just the row with the latest timestamp.

```sql
INSERT INTO status_changes (being_id, event_id, status, effective_display, is_permanent) VALUES
 (42, 1, 'snapped_dusted', 'Avengers: Infinity War', FALSE);

INSERT INTO status_changes (being_id, event_id, status, effective_display, is_permanent) VALUES
 (42, NULL, 'resurrected', 'Avengers: Endgame - Hulk snap', TRUE);
```

Your Doomsday page query is then: for every being, `SELECT * FROM status_changes WHERE being_id = X ORDER BY created_at DESC LIMIT 1` — that's their current badge. The full history (for a "life story" timeline on their detail page) is just the unfiltered list.

---

## 10. `relationships` — the graph the Relation Map page renders directly

This is a **self-referential many-to-many table on `beings`**: `being_a_id` and `being_b_id` are both foreign keys back to the same table. This is what makes it a graph rather than a hierarchy — anyone can relate to anyone, in any direction, with any type.

```sql
INSERT INTO relationships (being_a_id, being_b_id, relationship_type, is_mutual, start_event_id) VALUES
 (42, 7, 'friend', TRUE, NULL),      -- Bucky & Steve Rogers, lifelong friends
 (42, 15, 'enemy', FALSE, 1);        -- Bucky (as Winter Soldier) & a victim, one-directional
```

For the graph component, `beings` rows are nodes and `relationships` rows are edges — no translation layer needed, RelationGraph.jsx can consume this table close to verbatim. `is_mutual = FALSE` lets you render directional arrows (e.g. "mentor → student" reads differently in each direction) while `TRUE` relationships render as a plain undirected line.

Because it references `beings.id` and not `identities.id`, relationships are between *people*, not personas — Bucky-the-person is Steve's friend regardless of which codename he's currently using, which matches how you'd actually want the graph to read.

---

## 11. `powers_abilities` and `being_powers` — abilities as data, not text

Rather than a free-text "powers" field on `beings` (which can't be filtered or compared), powers are their own reference table, joined per-being with source and proficiency:

```sql
INSERT INTO powers_abilities (name, category) VALUES ('Enhanced Strength', 'physical');

INSERT INTO being_powers (being_id, power_id, power_source, proficiency_level, acquired_event_id) VALUES
 (42, 1, 'Soviet Super Soldier Serum', 4, NULL);
```

This is what lets you build a "compare two characters' powers side by side" feature, or filter the Characters page by "has magic-category powers," without any string parsing.

---

## 12. `items_artifacts` and `being_items` — objects with ownership history

Infinity Stones, Mjolnir, Captain America's shield — items that matter enough to track who has held them and when, using the same start/end event pattern as memberships:

```sql
INSERT INTO items_artifacts (slug, name, item_type) VALUES ('cap-shield', 'Captain America''s Shield', 'weapon');

INSERT INTO being_items (being_id, item_id, relationship_type, start_event_id) VALUES
 (7, 1, 'wielder', NULL);   -- original wielder
```

When the shield passes to a successor, you don't edit this row — you close it with `end_event_id` and insert a new row for the new wielder, preserving the full chain of custody for a "history of this item" view.

---

## 13. `tags` — the escape hatch

`being_tags` and `media_tags` exist because you will inevitably want to group things in ways the structured schema didn't anticipate ("fan-favorite," "posthumously revealed," "post-credit-only") without a migration. Use sparingly — if a tag starts getting used for filtering logic that matters (like alive/dead), it probably belongs in a real column instead, not a tag.

---

## 14. How it all connects — the shape of a full character insert

For a new character, the insert order that respects all foreign keys is:

1. `beings` (the person exists)
2. `identities` (their name(s))
3. `being_species` (referencing existing `species`)
4. `appearances` (referencing existing `media`)
5. `portrayals` (referencing existing `actors` + the `identities` just created)
6. `memberships` (referencing existing `organizations`)
7. `being_powers`, `being_items`, `being_locations` (referencing existing reference tables)
8. `relationships` (referencing other `beings` that must already exist)
9. `status_changes` (their current/historical state)
10. `event_participants` (if they were involved in existing `events`)

Reference tables (`species`, `universes`, `sagas_phases`, `organizations`, `media`, `actors`, `powers_abilities`, `items_artifacts`, `locations`, `timeline_eras`, `events`, `variant_groups`) should generally be seeded *once*, up front, since many beings will share them — you're not re-creating "Avengers" or "Phase 1" for every character.

## 15. The one query pattern that ties it together

Once populated, a single character's full profile page is assembled from around ten queries, all filtered by one `being_id`. This is intentional: it means a `useEntity('characters', slug)` hook and API layer can fetch each section (identities, appearances, portrayals, relationships, powers, items, status history) independently and render progressively, rather than needing one giant fragile join.
