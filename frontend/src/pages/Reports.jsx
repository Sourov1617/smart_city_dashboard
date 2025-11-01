import { Box, Typography } from '@mui/material';
import { Assessment } from '@mui/icons-material';

const Reports = () => {
  return (
    <Box>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Reports & Analytics
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Generate and download reports
      </Typography>
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <Box textAlign="center">
          <Assessment sx={{ fontSize: 80, color: 'primary.main', mb: 2 }} />
          <Typography variant="h6" color="text.secondary">
            Reports module coming soon
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default Reports;
