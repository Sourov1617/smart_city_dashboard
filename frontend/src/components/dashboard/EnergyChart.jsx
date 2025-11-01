import { Box } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', consumption: 1200 },
  { name: 'Tue', consumption: 1350 },
  { name: 'Wed', consumption: 1280 },
  { name: 'Thu', consumption: 1400 },
  { name: 'Fri', consumption: 1500 },
  { name: 'Sat', consumption: 1100 },
  { name: 'Sun', consumption: 1050 },
];

const EnergyChart = () => {
  return (
    <Box sx={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="consumption" fill="#9c27b0" />
        </BarChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default EnergyChart;
