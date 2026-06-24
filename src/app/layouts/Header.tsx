import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Avatar,
} from "@mui/material";

export default function Header() {
  return (
    <AppBar
      position="static"
      color="inherit"
      elevation={1}
    >
      <Toolbar>
        <Typography variant="h6">
          Payment Gateway
        </Typography>

        <Box sx={{ flexGrow: 1 }} />

        <Avatar>T</Avatar>
      </Toolbar>
    </AppBar>
  );
}