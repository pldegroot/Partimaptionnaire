# Partimap-Next plan & ontwerp

## Architectuuroverzicht (tekstdiagram)

```
[Browser]
  |  (HTTPS)
  v
[Frontend - React/Vite]
  |  REST (project config, bijdragen) / WFS
  v
[Backend - Node/Express]
  |  (KML -> JSON config)
  |  SQL (PostGIS)
  v
[PostGIS] <----> [GeoServer]
  ^                 |
  |                 | WMS/WFS/WFS-T
  +-----------------+
```

**Componenten & datastromen**
- Frontend laadt projectconfig via `GET /projects/:id/config` en gebruikt WMS/WFS voor kaartlagen en bijdragen.
- Backend parseert Partimap KML naar JSON-config en slaat projectconfig op (v1 in memory, v2 in DB).
- GeoServer publiceert WMS/WFS voor achtergrondlagen en bijdragen; WFS-T gebruikt een service account voor schrijven.
- Alternatief voor WFS-T: backend schrijft naar PostGIS en GeoServer serveert dezelfde tabel via WFS.

**Security**
- WFS-T achter Basic Auth (service account) + CORS whitelist.
- Backend gebruikt rate limiting + input validatie + logging met instelbare retentie.
- Optionele admin login voor upload van KML/config.

## Functionele scope

**MVP (v1)**
- Project aanmaken via KML upload.
- Intro/consent stap.
- Thema kiezen (indien KML dat definieert).
- Teken-tool (punt/lijn/vlak) met OpenLayers.
- Formulier met validatie op basis van KML-config.
- Submit via WFS-T of backend API.
- Resultaten tonen (kaart + lijst) met filters.
- Export (admin) naar GeoJSON/CSV.

**Backlog (v2)**
- Moderatie (pending/approved).
- Heatmaps en dashboards.
- Meertaligheid + per-project branding.
- Login/rollen + SSO.
- Bestandsuploads per bijdrage.
- Versiebeheer van configuraties.

## Datamodel & mapping

**Partimap KML -> JSON config**
- `Document.name` -> project titel.
- `Document.description` -> project omschrijving.
- `Folder` -> thema/categorie.
- `Placemark` + `Point|LineString|Polygon` -> geometry type(s) per thema.
- `ExtendedData/Data` -> vragen (label, type, required, options).

**JSON config -> GeoServer**
- `layers[]` definieert WMS/WFS endpoints en layerName.
- `themes[]` definieert tekenregels en bijbehorende attributen.

**GeoServer/PostGIS**
- `contributions` tabel bevat geometry, project_id, theme en `properties` JSONB.
- GeoServer publiceert `contributions` als WFS/WMS layer.

## UX wireframe (tekst)

- **Top bar**: projectnaam links, help + taal rechts.
- **Layout**: kaart links (60-70%), wizard panel rechts (30-40%).
- **Wizard**:
  1. Intro + consent.
  2. Thema kiezen.
  3. Teken geometry.
  4. Formulier.
  5. Bevestigen + submit.
- **Resultaten**: onder de kaart lijst met filters (thema, datum) + export knop.

## UI-stijlrichtlijnen (Maptionnaire-achtig)
- Veel witruimte, lichte achtergrond (#f6f8fb).
- Ronde knoppen en panelen, zachte schaduwen.
- Duidelijke primaire CTA (blauw), secundaire accentkleur (groen).
- Minimalistische iconen, rustige typografie.
- Toegankelijkheid: focus states, contrast ≥ 4.5:1.

## Repo-structuur

```
/Partimaptionnaire
  /backend        # Express + KML parser
  /frontend       # React + MUI + OpenLayers
  /db/init        # PostGIS init scripts
  /docs           # Architectuur, plan, geoserver setup
  docker-compose.yml
```

## Bouwplan (stap-voor-stap)

1. **Start omgeving**
   - `docker compose up` (start PostGIS, GeoServer, backend, frontend).
2. **GeoServer configureren** (zie `docs/geoserver.md`).
3. **KML importeren**
   - `POST /projects` met KML payload (via admin UI/CLI).
4. **Frontend koppelen**
   - Config ophalen via `GET /projects/:id/config`.
   - Teken-tool instellen op basis van `themes`.
5. **Bijdragen opslaan**
   - WFS-T direct naar GeoServer *of* `POST /projects/:id/contributions`.
6. **Resultaten tonen**
   - WFS ophalen en renderen op kaart + lijst.

## Aannames (KML.md)
- ExtendedData/Data bevat vragen en metadata.
- Folder/Placemark structuur is leidend voor thema’s.
- Details zoals icon styles worden later uitgebreid.

