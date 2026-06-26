'use client';

import { Box, Card, CardContent, Typography } from '@mui/material';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { FORECAST_DATA } from '@/lib/forecast-data';

export default function ForecastChart() {
  return (
    <Box
      component="section"
      aria-label="Historical consumption and forecast chart"
      sx={{ padding: { xs: '0 16px 32px', md: '0 40px 40px' } }}
    >
      <Card
        sx={{
          borderRadius: 1,
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        }}
      >
        <CardContent>
          <Typography
            sx={{
              color: 'text.primary',
              fontSize: 18,
              fontWeight: 600,
              marginBottom: 2.5,
            }}
          >
            Historical Consumption vs Forecast
          </Typography>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart
              data={FORECAST_DATA}
              margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis
                dataKey="month"
                stroke="#999"
                style={{ fontSize: '12px' }}
              />
              <YAxis
                label={{ value: 'QTY', angle: -90, position: 'insideLeft' }}
                stroke="#999"
                style={{ fontSize: '12px' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                }}
              />
              <Legend wrapperStyle={{ paddingTop: '20px' }} iconType="line" />
              <Line
                type="monotone"
                dataKey="historical"
                stroke="#1976d2"
                strokeWidth={2}
                dot={false}
                name="Historical"
              />
              <Line
                type="monotone"
                dataKey="forecast"
                stroke="#f57c00"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
                name="Forecast"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </Box>
  );
}
