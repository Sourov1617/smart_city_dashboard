import { Box, Typography } from '@mui/material';
import { Map } from '@mui/icons-material';

const Zones = () => {
  return (
    <Box>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        City Zones
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Manage city zones and their configurations
      </Typography>
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <Box textAlign="center">
          <Map sx={{ fontSize: 80, color: 'primary.main', mb: 2 }} />
          <Typography variant="h6" color="text.secondary">
            City zones module coming soon
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default Zones;
