"use client";

import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";

import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  Box,
  Toolbar,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import DashboardIcon from "@mui/icons-material/Dashboard";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import CodeIcon from "@mui/icons-material/Code";
import SupervisorAccountIcon from "@mui/icons-material/SupervisorAccount";
import LogoutIcon from "@mui/icons-material/Logout";

import Link from "next/link";

const drawerWidth = 240;

export default function Sidebar() {
  const { roles, isAuthenticated, logout } = useAuth();
  const [open, setOpen] = useState(false);

  if (!isAuthenticated) return null;

  const isDev = roles.includes("DEVELOPPEUR");
  const isLead = roles.includes("TECHLEAD");
  const isAdmin = roles.includes("RESPONSABLE_IT");

  const menuItems = [
    { text: "Dashboard", icon: <DashboardIcon />, href: "/dashboard", show: true },
    { text: "Développeur", icon: <CodeIcon />, href: "/dev", show: isDev || isLead || isAdmin },
    { text: "Tech Lead", icon: <SupervisorAccountIcon />, href: "/lead", show: isLead || isAdmin },
    { text: "Admin", icon: <AdminPanelSettingsIcon />, href: "/admin", show: isAdmin },
  ];

  return (
    <>
      {/* Bouton toggle */}
      <IconButton
        onClick={() => setOpen(true)}
        sx={{
          position: "fixed",
          top: 15,
          left: 15,
          color: "white",
          zIndex: 2000,
          background: "rgba(0,0,0,0.6)",
          "&:hover": { background: "rgba(0,0,0,0.8)" },
        }}
      >
        <MenuIcon />
      </IconButton>

      {/* Drawer Sidebar */}
      <Drawer
        variant="temporary"
        open={open}
        onClose={() => setOpen(false)}
        sx={{
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            backgroundColor: "#1f1f1f",
            color: "white",
          },
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: "auto" }}>
          <List>
            {menuItems.map(
              (item, index) =>
                item.show && (
                  <ListItem key={index} disablePadding>
                    <Link href={item.href} style={{ width: "100%", textDecoration: "none", color: "inherit" }}>
                      <ListItemButton>
                        <ListItemIcon sx={{ color: "white" }}>{item.icon}</ListItemIcon>
                        <ListItemText primary={item.text} />
                      </ListItemButton>
                    </Link>
                  </ListItem>
                )
            )}

            {/* Logout */}
            <ListItem disablePadding onClick={logout}>
              <ListItemButton>
                <ListItemIcon sx={{ color: "red" }}><LogoutIcon /></ListItemIcon>
                <ListItemText primary="Se déconnecter" sx={{ color: "red" }} />
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </>
  );
}
