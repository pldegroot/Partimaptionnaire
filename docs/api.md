# Partimap-Next API (concept)

## Projects

### POST /projects
Upload Partimap KML and create a project.

**Body**
```json
{
  "kml": "<kml>...</kml>"
}
```

**Response**
```json
{
  "id": "uuid",
  "title": "Projectnaam",
  "description": "...",
  "createdAt": "2026-01-20T08:00:00.000Z",
  "themes": [],
  "layers": []
}
```

### GET /projects
List projects (memory store).

### GET /projects/:id/config
Return full project config.

## Contributions

### GET /projects/:id/contributions
Return GeoJSON FeatureCollection for a project.

### POST /projects/:id/contributions
Create a contribution.

**Body**
```json
{
  "geometry": { "type": "Point", "coordinates": [4.9, 52.37] },
  "properties": { "note": "..." },
  "theme": "verkeer"
}
```
