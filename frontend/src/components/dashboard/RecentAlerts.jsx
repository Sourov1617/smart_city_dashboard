import { Box, Typography, Chip, List, ListItem, ListItemText } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Warning, Error, Info } from '@mui/icons-material';

const RecentAlerts = ({ alerts }) => {
  const navigate = useNavigate();

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
        return 'error';
      case 'high':
        return 'warning';
      case 'medium':
        return 'info';
      default:
        return 'default';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical':
        return <Error fontSize="small" />;
      case 'high':
      case 'medium':
        return <Warning fontSize="small" />;
      default:
        return <Info fontSize="small" />;
    }
  };

  if (!alerts || alerts.length === 0) {
    return (
      <Box textAlign="center" py={3}>
        <Typography variant="body2" color="text.secondary">
          No recent alerts
        </Typography>
      </Box>
    );
  }

  return (
    <List>
      {alerts.map((alert) => (
        <ListItem
          key={alert._id}
          sx={{
            borderRadius: 2,
            mb: 1,
            backgroundColor: 'action.hover',
            cursor: 'pointer',
            '&:hover': {
              backgroundColor: 'action.selected',
            },
          }}
          onClick={() => navigate('/alerts')}
        >
          <ListItemText
            primary={
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Typography variant="body2" fontWeight={600}>
                  {alert.title}
                </Typography>
                <Chip
                  label={alert.severity}
                  size="small"
                  color={getSeverityColor(alert.severity)}
                  icon={getSeverityIcon(alert.severity)}
                />
              </Box>
            }
            secondary={
              <Typography variant="caption" color="text.secondary">
                {alert.zone?.name} • {new Date(alert.createdAt).toLocaleString()}
              </Typography>
            }
          />
        </ListItem>
      ))}
    </List>
  );
};

export default RecentAlerts;
