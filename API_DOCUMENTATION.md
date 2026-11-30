# DelQuant API Documentation

Public reference for the DelQuant NBA projection service.

## Today’s projections

`GET /projections/today`

Returns the current projection contract for the available player pool. The feed is designed for scheduled, pre-game consumption by fantasy platforms, sportsbooks, media products, analytics tools, and other NBA applications.

### Request

```bash
curl "$DELQUANT_BASE_URL/projections/today" \
  -H "X-API-Key: $DELQUANT_API_KEY"
```

The production service URL and API key are supplied during the technical handoff. Do not commit credentials to source control.

### Response

```json
{
  "players": [
    {
      "player_id": "203999",
      "name": "Example Player",
      "team": "DEN",
      "position": "C",
      "projected_minutes": 34.2,
      "is_b2b": false,
      "pts": 26.8,
      "pts_std": 5.42,
      "pts_conf": 0.72,
      "reb": 12.1,
      "reb_std": 2.88,
      "reb_conf": 0.69,
      "ast": 8.9,
      "ast_std": 2.41,
      "ast_conf": 0.70,
      "fg3m": 1.2,
      "fg3m_std": 0.66,
      "fg3m_conf": 0.61,
      "stl": 1.3,
      "stl_std": 0.54,
      "stl_conf": 0.67,
      "blk": 0.9,
      "blk_std": 0.50,
      "blk_conf": 0.62
    }
  ]
}
```

## Field guide

| Field | Meaning |
|---|---|
| `player_id` | DelQuant’s canonical player identifier |
| `projected_minutes` | Expected minutes for the projection window |
| `pts`, `reb`, `ast`, `fg3m`, `stl`, `blk` | Category projections |
| `*_std` | Estimated standard deviation for the category |
| `*_conf` | Confidence surface for the category, returned on a bounded scale |
| `is_b2b` | Whether the player is in a back-to-back context where available |

Consumers should retain both their own universal player ID and DelQuant’s `player_id` when mapping the feed into an existing platform.

## Supporting endpoints

- `GET /health` — service liveness and version.
- `GET /players/lookup` — resolve a name or ID to a canonical player record.
- `GET /api/game-day/projections` — retrieve a dated game slate with opponent, location, rest, minutes, and contextual variance.
- `GET /api/local/historical-projections` — retrieve no-lookahead projections for a past decision date.
- `GET /api/team/player-profile` — retrieve projection, player context, archetype, risk, and historical comparison fields where available.

## Daily service profiles

DelQuant separates the source projection layer from downstream decision products. The core feed remains the structural projection; short-horizon profiles add recency or slate context for the decision being made.

- **Daily projections** — responsive player projections for individual-market research and comparison. Market filters, edge thresholds, and staking remain downstream application logic.
- **Daily slate** — dated game-day projections and lineup inputs for fantasy workflows. Salary, ownership, contest, exposure, and lineup rules remain in the downstream application layer.

The dedicated service surfaces are `GET /api/services/daily/projections`, `GET /api/services/daily/projections/batch`, and `GET /api/services/daily/slate`. They require the partner `X-API-Key` and a dated request. The request selector remains `projection_mode=game_day|daily_ewm` for compatibility, but the served dated artifact reports its actual model and projection mode. The current validated DailyEngine artifact is `dailyengine-v3-historical-context-depth-chart`, with feature version `dailyengine-features-v3-type-minutes-plus-historical-context` and projection mode `dailyengine_v3_historical_context_depth_chart`.

V3 keeps the structural/season projection visible beside the adjusted daily projection. Daily rows include projected minutes, `minutes_rank`, `minutes_role`, starter-status provenance, recent L5/L10 form, per-stat projection, standard deviation, confidence where available, and 80%/90% ranges when served from the validated artifact. The V3 allocation is based on a dated pre-tip depth chart and constrained rotation hierarchy; it does not invent replacement minutes when the depth chart is invalid. Historical and current responses include `as_of_date`, `as_of_timestamp`, `as_of_precision`, `model_version`, `no_lookahead`, `game_id_source`, and `tipoff_time_available`. The timestamp is a deterministic date-level cutoff, not tipoff-aligned.

`/api/services/daily/projections/batch` accepts `start_date`, `end_date`, `seasons`, `include_contextual_variance`, `include_empty_dates`, and `projection_mode`, and returns dated snapshots under the `delquant-daily-projections-batch-v1` contract. Dates with no slate are omitted unless `include_empty_dates=true`. Future-date responses are served only from validated, date-specific artifacts and fail closed when the artifact is missing, wrong-dated, stale, or not no-lookahead.

The underlying integration surfaces are `GET /projections/today`, `GET /api/game-day/projections`, `POST /tools/lineup/optimize`, and `GET /tools/streaming-candidates`. Do not treat either daily feed as a replacement for the structural projection. Market lines, odds, edge filters, staking, salary, ownership, contest rules, and lineup decisions remain downstream application logic.

### V3 daily row shape

```json
{
  "player_id": "1628398",
  "player_name": "Example Player",
  "team": "MIL",
  "opponent": "SAS",
  "game_date": "2026-11-30",
  "projected_minutes": 30.3,
  "minutes_rank": 2,
  "minutes_role": "core_rotation",
  "starter_status": "inferred_likely_starter",
  "props": {
    "points": {"projection": 14.23, "season_projection": 11.9, "std_dev": 6.27, "confidence": null},
    "rebounds": {"projection": 3.51, "season_projection": 3.9, "std_dev": 2.61, "confidence": null}
  },
  "structural_projection": {"points": 11.9, "rebounds": 3.9},
  "adjusted_projection": {"points": 14.23, "rebounds": 3.51},
  "context": {"projection_mode": "dailyengine_v3_historical_context_depth_chart", "source": "DelQuant", "no_lookahead": true}
}
```

## Authentication and errors

Protected requests use:

```http
X-API-Key: YOUR_API_KEY
```

- `200` — request succeeded
- `401` — missing or invalid API key
- `404` — player, date, or artifact unavailable
- `422` — invalid parameter or request body
- `503` — required service configuration unavailable

## Operating model

- API version: `1.2.0`
- Current DailyEngine artifact: `dailyengine-v3-historical-context-depth-chart`
- Refresh: nightly, with optional morning refresh
- Delivery: JSON API, batch feed, or report bundle
- Initial package: scheduled/pre-game delivery; live in-game updates are not included

For the full interactive guide and downloadable Python examples, see the [developer documentation](https://delquant.com/developers/).
