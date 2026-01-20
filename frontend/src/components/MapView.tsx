import { useEffect, useRef } from "react";
import { Box, Paper, Stack, Typography } from "@mui/material";
import Map from "ol/Map";
import View from "ol/View";
import { fromLonLat } from "ol/proj";
import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";

const MapView = () => {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const mapInstance = useRef<Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;

    mapInstance.current = new Map({
      target: mapRef.current,
      layers: [
        new TileLayer({
          source: new OSM(),
        }),
      ],
      view: new View({
        center: fromLonLat([4.895, 52.37]),
        zoom: 13,
      }),
    });
  }, []);

  return (
    <Paper sx={{ height: "100%", position: "relative" }}>
      <Box
        ref={mapRef}
        sx={{
          height: "100%",
          minHeight: 360,
          borderRadius: 4,
          overflow: "hidden",
        }}
      />
      <Stack
        spacing={0.5}
        sx={{
          position: "absolute",
          left: 24,
          top: 24,
          backgroundColor: "background.paper",
          borderRadius: 3,
          px: 2,
          py: 1.5,
        }}
      >
        <Typography variant="subtitle2">Tekenmodus</Typography>
        <Typography variant="body2" color="text.secondary">
          Kies een punt, lijn of vlak
        </Typography>
      </Stack>
    </Paper>
  );
};

export default MapView;
