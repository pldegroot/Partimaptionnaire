import {
  Box,
  Button,
  LinearProgress,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

const WizardPanel = () => {
  return (
    <Paper sx={{ p: 3, height: "100%" }}>
      <Stack spacing={2.5}>
        <Box>
          <Typography variant="overline" color="text.secondary">
            Stap 2 van 5
          </Typography>
          <Typography variant="h5">Kies je thema</Typography>
        </Box>
        <LinearProgress variant="determinate" value={40} sx={{ height: 8, borderRadius: 999 }} />
        <Stack spacing={1}>
          <Button variant="outlined" fullWidth>
            Groen & Parken
          </Button>
          <Button variant="outlined" fullWidth>
            Verkeer & Mobiliteit
          </Button>
          <Button variant="outlined" fullWidth>
            Veiligheid
          </Button>
        </Stack>
        <Box>
          <Typography variant="subtitle1">Korte toelichting</Typography>
          <Typography variant="body2" color="text.secondary">
            Kies het thema dat het beste past bij jouw idee. Daarna kun je een locatie tekenen.
          </Typography>
        </Box>
        <TextField
          label="Opmerking (optioneel)"
          placeholder="Typ hier je eerste gedachte"
          multiline
          rows={3}
        />
        <Stack direction="row" spacing={2} justifyContent="space-between">
          <Button variant="text" color="inherit">
            Terug
          </Button>
          <Button variant="contained">Verder</Button>
        </Stack>
      </Stack>
    </Paper>
  );
};

export default WizardPanel;
