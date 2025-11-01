import { Box, Typography } from '@mui/material';
import { People } from '@mui/icons-material';

const Users = () => {
  return (
    <Box>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        User Management
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Manage system users and permissions
      </Typography>
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <Box textAlign="center">
          <People sx={{ fontSize: 80, color: 'primary.main', mb: 2 }} />
          <Typography variant="h6" color="text.secondary">
            User management module coming soon
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default Users;
