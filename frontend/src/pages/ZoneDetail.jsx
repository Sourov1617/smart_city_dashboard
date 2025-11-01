import { Box, Typography } from '@mui/material';

const ZoneDetail = () => {
  return (
    <Box>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Zone Details
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Detailed information about the selected zone
      </Typography>
    </Box>
  );
};

export default ZoneDetail;
