import { Box, Typography } from '@mui/material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Sample data - replace with real data from API
const data = [
  { name: 'Mon', traffic: 65, energy: 240, waste: 82 },
  { name: 'Tue', traffic: 72, energy: 258, waste: 78 },
  { name: 'Wed', traffic: 68, energy: 245, waste: 85 },
  { name: 'Thu', traffic: 75, energy: 270, waste: 80 },
  { name: 'Fri', traffic: 85, energy: 290, waste: 90 },
  { name: 'Sat', traffic: 60, energy: 220, waste: 75 },
  { name: 'Sun', traffic: 55, energy: 210, waste: 70 },
];

const TrafficChart = () => {
  return (
    <Box sx={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="traffic" stroke="#1976d2" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default TrafficChart;
