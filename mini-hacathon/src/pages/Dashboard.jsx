import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Box,
  Button,
  CssBaseline,
  Collapse,
} from "@mui/material";
import {
  Menu as MenuIcon,
  ExpandLess,
  ExpandMore,
} from "@mui/icons-material";
import LogoutIcon from "@mui/icons-material/Logout";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { auth } from "../firebase";
import { createTheme, ThemeProvider } from "@mui/material/styles";

const drawerWidth = 240;

// 🎨 custom theme
const theme = createTheme({
  palette: {
    primary: { main: "#935aa3" },
    secondary: { main: "#4b2c68" },
    background: { default: "#f9f5fc" },
  },
});

const Dashboard = () => {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [openFolders, setOpenFolders] = React.useState({});
  const navigate = useNavigate();

  // logout handler
  const handleLogout = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out of your account.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#935aa3",
      cancelButtonColor: "#4b2c68",
      confirmButtonText: "Yes, Logout",
      cancelButtonText: "Cancel",
    }).then(async (result) => {
      if (result.isConfirmed) {
        await auth.signOut();
        Swal.fire("Logged Out!", "You have been logged out.", "success");
        navigate("/login");
      }
    });
  };

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  const toggleFolder = (folder) =>
    setOpenFolders((prev) => ({
      ...prev,
      [folder]: !prev[folder],
    }));

  // 📂 Drawer structure
  const drawer = (
    <Box sx={{ textAlign: "left", color: "white", mt: 8 }}>
      <List>
        {/* Dashboard */}
        <ListItem button onClick={() => navigate("/dashboard")}>
          <ListItemText primary="Dashboard Home" />
        </ListItem>

        {/* Donors Folder */}
        <ListItem button onClick={() => toggleFolder("donors")}>
          <ListItemText primary="Donors" />
          {openFolders["donors"] ? <ExpandLess /> : <ExpandMore />}
        </ListItem>
        <Collapse in={openFolders["donors"]} timeout="auto" unmountOnExit>
          <List component="div" disablePadding sx={{ pl: 4 }}>
            <ListItem button onClick={() => navigate("/donor-form")}>
              <ListItemText primary="Donor Form" />
            </ListItem>
            <ListItem button onClick={() => navigate("/donor-list")}>
              <ListItemText primary="Donor List" />
            </ListItem>
          </List>
        </Collapse>

        {/* Blood Stock Folder */}
        <ListItem button onClick={() => toggleFolder("bloodstock")}>
          <ListItemText primary="Blood Stock" />
          {openFolders["bloodstock"] ? <ExpandLess /> : <ExpandMore />}
        </ListItem>
        <Collapse in={openFolders["bloodstock"]} timeout="auto" unmountOnExit>
          <List component="div" disablePadding sx={{ pl: 4 }}>
            <ListItem button onClick={() => navigate("/blood-units")}>
              <ListItemText primary="Available Units" />
            </ListItem>
            <ListItem button onClick={() => navigate("/blood-requests")}>
              <ListItemText primary="Requests" />
            </ListItem>
          </List>
        </Collapse>

        {/* Reports Folder */}
        <ListItem button onClick={() => toggleFolder("reports")}>
          <ListItemText primary="Reports" />
          {openFolders["reports"] ? <ExpandLess /> : <ExpandMore />}
        </ListItem>
        <Collapse in={openFolders["reports"]} timeout="auto" unmountOnExit>
          <List component="div" disablePadding sx={{ pl: 4 }}>
            <ListItem button onClick={() => navigate("/donor-report")}>
              <ListItemText primary="Donor Report" />
            </ListItem>
            <ListItem button onClick={() => navigate("/stock-report")}>
              <ListItemText primary="Stock Report" />
            </ListItem>
          </List>
        </Collapse>
      </List>
    </Box>
  );

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ display: "flex", bgcolor: "background.default" }}>
        <CssBaseline />

        {/* Navbar */}
        <AppBar
          position="fixed"
          sx={{
            zIndex: (theme) => theme.zIndex.drawer + 1,
            backgroundColor: "#935aa3",
          }}
        >
          <Toolbar>
            {/* mobile menu icon */}
            <IconButton
              color="inherit"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2, display: { sm: "none" } }}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              Blood Bank Dashboard
            </Typography>
            <Button
              color="secondary"
              variant="contained"
              startIcon={<LogoutIcon />}
              onClick={handleLogout}
              sx={{ borderRadius: "20px", textTransform: "none" }}
            >
              Logout
            </Button>
          </Toolbar>
        </AppBar>

        {/* Sidebar Drawer */}
        <Box
          component="nav"
          sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
        >
          {/* Mobile Drawer */}
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{ keepMounted: true }}
            sx={{
              display: { xs: "block", sm: "none" },
              "& .MuiDrawer-paper": {
                width: drawerWidth,
                bgcolor: "#935aa3",
                color: "white",
                transition: "0.3s ease",
              },
            }}
          >
            {drawer}
          </Drawer>

          {/* Desktop Drawer */}
          <Drawer
            variant="permanent"
            sx={{
              display: { xs: "none", sm: "block" },
              "& .MuiDrawer-paper": {
                width: drawerWidth,
                bgcolor: "#935aa3",
                color: "white",
                transition: "0.3s ease",
              },
            }}
            open
          >
            {drawer}
          </Drawer>
        </Box>

        {/* Main Content */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: 3,
            width: { sm: `calc(100% - ${drawerWidth}px)` },
            bgcolor: "#f3e9f7",
            minHeight: "100vh",
          }}
        >
          <Toolbar />
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              mt: 5,
            }}
          >
            <Typography
              variant="h3"
              gutterBottom
              sx={{ fontWeight: "bold", color: "#4b2c68" }}
            >
              🩸 Blood Bank Dashboard
            </Typography>
            <Typography variant="h6" sx={{ mb: 4, color: "#6d4a7b" }}>
              Manage donors, track blood stock & view reports — all in one place!
            </Typography>

            {/* Cards Section */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "1fr 1fr",
                  md: "1fr 1fr 1fr",
                },
                gap: 3,
                mt: 2,
                width: "100%",
                maxWidth: "1000px",
              }}
            >
              {/* Donors Card */}
              <Box
                sx={cardStyle}
                onClick={() => navigate("/donor-list")}
              >
                <Typography variant="h5" sx={{ color: "#935aa3", mb: 1 }}>
                  👥 Donors
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Add new donors and manage donor records.
                </Typography>
              </Box>

              {/* Blood Stock Card */}
              <Box
                sx={cardStyle}
                onClick={() => navigate("/blood-units")}
              >
                <Typography variant="h5" sx={{ color: "#935aa3", mb: 1 }}>
                  🏥 Blood Stock
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Monitor available blood units & patient requests.
                </Typography>
              </Box>

              {/* Reports Card */}
              <Box
                sx={cardStyle}
                onClick={() => navigate("/donor-report")}
              >
                <Typography variant="h5" sx={{ color: "#935aa3", mb: 1 }}>
                  📊 Reports
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Generate donor & stock reports for records.
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

// 🔹 common card style
const cardStyle = {
  p: 3,
  bgcolor: "white",
  borderRadius: "15px",
  boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
  transition: "0.3s",
  "&:hover": { transform: "scale(1.05)", cursor: "pointer" },
  textAlign: "center",
};

export default Dashboard;
