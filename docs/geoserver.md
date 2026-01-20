# GeoServer configuratie (voorbeeld)

## 1. Workspace
- Naam: `partimap`
- Namespace URI: `https://geo.burosro.nl/partimap`

## 2. Datastore (PostGIS)
- Workspace: `partimap`
- Store name: `partimap_postgis`
- Host: `postgis`
- Database: `partimap`
- User: `partimap`
- Password: `partimap`
- Schema: `public`

## 3. Feature type publiceren
- Table: `contributions`
- Native CRS: `EPSG:4326`
- Declare SRS: `EPSG:4326`
- Enable WFS + WMS

## 4. WFS-T
- Settings -> Global: enable WFS
- Services -> WFS: enable Transaction
- Create user `partimap_writer` met only write rechten op `contributions`

## 5. CORS
- Voor reverse proxy: voeg `Access-Control-Allow-Origin` en `Access-Control-Allow-Headers` toe.
- Sta `Authorization` header toe voor Basic Auth.

## 6. Testen
- WMS: `http://localhost:8080/geoserver/partimap/wms`
- WFS: `http://localhost:8080/geoserver/partimap/ows?service=WFS&version=2.0.0&request=GetFeature&typeName=partimap:contributions`
- WFS-T: POST transaction naar `.../wfs` met Basic Auth.
