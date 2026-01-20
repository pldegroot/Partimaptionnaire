import { Box, Button, Chip, Container, Stack } from "@mui/material";
import TopBar from "./components/TopBar";
import MapView from "./components/MapView";
import WizardPanel from "./components/WizardPanel";
import ProjectLoader from "./components/ProjectLoader";

const App = () => {
  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "background.default" }}>
      <TopBar projectName="[INVULLEN: Projectnaam]" />
      <Container maxWidth={false} sx={{ py: 3 }}>
        <ProjectLoader />
        <Stack direction={{ xs: "column", lg: "row" }} spacing={3} alignItems="stretch">
          <Box sx={{ flex: 1.7, minHeight: { xs: 360, lg: 640 } }}>
            <MapView />
          </Box>
          <Box sx={{ flex: 1, minWidth: { lg: 360 } }}>
            <WizardPanel />
          </Box>
        </Stack>
        <Stack direction="row" spacing={1.5} sx={{ mt: 2 }}>
          <Chip label="OSM basemap" color="default" />
          <Chip label="WMS layers" color="default" />
          <Chip label="WFS-T ready" color="default" />
          <Button variant="contained">Start deelname</Button>
        </Stack>
      </Container>
    </Box>
  );
};

export default App;
