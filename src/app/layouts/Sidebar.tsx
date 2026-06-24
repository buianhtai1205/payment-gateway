import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import ReceiptIcon from "@mui/icons-material/Receipt";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import CodeIcon from "@mui/icons-material/Code";
import PaymentIcon from "@mui/icons-material/Payment";

import { NavLink } from "react-router-dom";

const menus = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: <DashboardIcon />,
  },
  {
    label: "Transactions",
    path: "/transactions",
    icon: <ReceiptIcon />,
  },
  {
    label: "Payments",
    path: "/payments",
    icon: <PaymentIcon />,
  },
  {
    label: "Cards",
    path: "/cards",
    icon: <CreditCardIcon />,
  },
  {
    label: "ISO8583",
    path: "/iso8583",
    icon: <CodeIcon />,
  },
];

export default function Sidebar() {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 240,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: 240,
          boxSizing: "border-box",
        },
      }}
    >
      <List>
        {menus.map((menu) => (
          <ListItemButton
            key={menu.path}
            component={NavLink}
            to={menu.path}
            sx={{
              mx: 1,
              borderRadius: 1,
              "&.active": {
                bgcolor: "primary.main",
                color: "primary.contrastText",
                "& .MuiListItemIcon-root": {
                  color: "primary.contrastText",
                },
              },
            }}
          >
            <ListItemIcon>
              {menu.icon}
            </ListItemIcon>

            <ListItemText primary={menu.label} />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
}
