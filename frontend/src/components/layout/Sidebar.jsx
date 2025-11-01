import { useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Box,
  Typography,
  Divider,
  useTheme,
  alpha,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  Traffic as TrafficIcon,
  ElectricBolt as EnergyIcon,
  Delete as WasteIcon,
  HealthAndSafety as HealthIcon,
  Warning as AlertIcon,
  Map as MapIcon,
  Assessment as ReportIcon,
  People as PeopleIcon,
  LocationCity as CityIcon,
} from '@mui/icons-material';

const menuItems = [
  { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard', roles: ['admin', 'officer', 'citizen'] },
  { text: 'Traffic', icon: <TrafficIcon />, path: '/traffic', roles: ['admin', 'officer', 'citizen'] },
  { text: 'Energy', icon: <EnergyIcon />, path: '/energy', roles: ['admin', 'officer', 'citizen'] },
  { text: 'Waste Management', icon: <WasteIcon />, path: '/waste', roles: ['admin', 'officer', 'citizen'] },
  { text: 'Health & Environment', icon: <HealthIcon />, path: '/health', roles: ['admin', 'officer', 'citizen'] },
  { text: 'Alerts', icon: <AlertIcon />, path: '/alerts', roles: ['admin', 'officer', 'citizen'] },
  { text: 'City Zones', icon: <MapIcon />, path: '/zones', roles: ['admin', 'officer'] },
  { text: 'Reports', icon: <ReportIcon />, path: '/reports', roles: ['admin', 'officer'] },
];

const adminItems = [
  { text: 'User Management', icon: <PeopleIcon />, path: '/admin/users', roles: ['admin'] },
];

const Sidebar = ({ drawerWidth, mobileOpen, onDrawerToggle, isMobile }) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector((state) => state.auth);

  const isActive = (path) => location.pathname === path;

  const filteredMenuItems = menuItems.filter(item => 
    item.roles.includes(user?.role)
  );

  const filteredAdminItems = adminItems.filter(item => 
    item.roles.includes(user?.role)
  );

  const drawer = (
    <Box>
      <Toolbar
        sx={{
          background: theme.palette.mode === 'dark'
            ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
            : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          gap: 2,
        }}
      >
        <CityIcon sx={{ fontSize: 32 }} />
        <Box>
          <Typography variant="h6" fontWeight={700}>
            Smart City
          </Typography>
          <Typography variant="caption">
            Dashboard
          </Typography>
        </Box>
      </Toolbar>

      <Box sx={{ overflow: 'auto', mt: 2 }}>
        <List>
          {filteredMenuItems.map((item) => (
            <ListItem key={item.text} disablePadding sx={{ px: 1 }}>
              <ListItemButton
                onClick={() => {
                  navigate(item.path);
                  if (isMobile) onDrawerToggle();
                }}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  backgroundColor: isActive(item.path)
                    ? alpha(theme.palette.primary.main, 0.15)
                    : 'transparent',
                  color: isActive(item.path)
                    ? theme.palette.primary.main
                    : theme.palette.text.primary,
                  '&:hover': {
                    backgroundColor: alpha(theme.palette.primary.main, 0.1),
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    color: isActive(item.path)
                      ? theme.palette.primary.main
                      : theme.palette.text.secondary,
                    minWidth: 40,
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.text}
                  primaryTypographyProps={{
                    fontWeight: isActive(item.path) ? 600 : 400,
                    fontSize: '0.9rem',
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        {filteredAdminItems.length > 0 && (
          <>
            <Divider sx={{ my: 2 }} />
            <Box sx={{ px: 2, mb: 1 }}>
              <Typography
                variant="caption"
                color="text.secondary"
                fontWeight={600}
                textTransform="uppercase"
              >
                Administration
              </Typography>
            </Box>
            <List>
              {filteredAdminItems.map((item) => (
                <ListItem key={item.text} disablePadding sx={{ px: 1 }}>
                  <ListItemButton
                    onClick={() => {
                      navigate(item.path);
                      if (isMobile) onDrawerToggle();
                    }}
                    sx={{
                      borderRadius: 2,
                      mb: 0.5,
                      backgroundColor: isActive(item.path)
                        ? alpha(theme.palette.primary.main, 0.15)
                        : 'transparent',
                      color: isActive(item.path)
                        ? theme.palette.primary.main
                        : theme.palette.text.primary,
                      '&:hover': {
                        backgroundColor: alpha(theme.palette.primary.main, 0.1),
                      },
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        color: isActive(item.path)
                          ? theme.palette.primary.main
                          : theme.palette.text.secondary,
                        minWidth: 40,
                      }}
                    >
                      {item.icon}
                    </ListItemIcon>
                    <ListItemText
                      primary={item.text}
                      primaryTypographyProps={{
                        fontWeight: isActive(item.path) ? 600 : 400,
                        fontSize: '0.9rem',
                      }}
                    />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </>
        )}
      </Box>

      <Box
        sx={{
          position: 'absolute',
          bottom: 16,
          left: 16,
          right: 16,
          p: 2,
          borderRadius: 2,
          background: alpha(theme.palette.primary.main, 0.1),
          border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
        }}
      >
        <Typography variant="caption" color="text.secondary" display="block">
          Logged in as
        </Typography>
        <Typography variant="body2" fontWeight={600} noWrap>
          {user?.fullName}
        </Typography>
        <Typography variant="caption" color="primary" textTransform="uppercase">
          {user?.role}
        </Typography>
      </Box>
    </Box>
  );

  return (
    <Box
      component="nav"
      sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
    >
      {/* Mobile drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onDrawerToggle}
        ModalProps={{
          keepMounted: true, // Better open performance on mobile.
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: drawerWidth,
          },
        }}
      >
        {drawer}
      </Drawer>

      {/* Desktop drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: drawerWidth,
            borderRight: `1px solid ${theme.palette.divider}`,
          },
        }}
        open
      >
        {drawer}
      </Drawer>
    </Box>
  );
};

export default Sidebar;
