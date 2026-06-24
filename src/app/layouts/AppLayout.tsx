import { Outlet } from "react-router-dom";
import { Box } from "@mui/material";

import Header from "./Header";
import Sidebar from "./Sidebar";

export default function AppLayout() {
  return (
    <Box
      sx={{
        display: "flex",
        height: "100vh",
      }}
    >
      <Sidebar />

      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Header />

        <Box
          component="main"
          sx={{
            flex: 1,
            p: 3,
            bgcolor: "#f5f7fa",
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}