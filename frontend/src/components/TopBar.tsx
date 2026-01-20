import { AppBar, Box, Button, Stack, Toolbar, Typography } from "@mui/material";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import LanguageIcon from "@mui/icons-material/Language";

type TopBarProps = {
  projectName: string;
};

const TopBar = ({ projectName }: TopBarProps) => {
  return (
    <AppBar position="static" color="transparent" elevation={0}>
      <Toolbar sx={{ justifyContent: "space-between", py: 1 }}>
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: 2,
              backgroundColor: "primary.main",
            }}
          />
          <Typography variant="h6" color="text.primary">
            {projectName}
          </Typography>
        </Stack>
        <Stack direction="row" spacing={1} alignItems="center">
          <Button startIcon={<HelpOutlineIcon />} color="inherit">
            Help
          </Button>
          <Button startIcon={<LanguageIcon />} color="inherit">
            NL
          </Button>
        </Stack>
      </Toolbar>
    </AppBar>
  );
};

export default TopBar;
