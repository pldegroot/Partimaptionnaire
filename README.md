# Partimap-Next

On-prem participatiekaart-tool geïnspireerd op Partimap + Maptionnaire.

## Quick start

```bash
docker compose up
```

- Frontend: http://localhost:5173
- Backend: http://localhost:4000
- GeoServer: http://localhost:8080/geoserver

## Project config
Gebruik `POST /projects` om een Partimap KML te uploaden. Zie `docs/api.md` voor de API.

## GeoServer
Zie `docs/geoserver.md` voor workspace/store/layer setup en WFS-T instellingen.
