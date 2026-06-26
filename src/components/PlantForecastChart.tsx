'use client';

import { useState } from 'react';
import { Box, Button, Card, CardContent, Typography } from '@mui/material';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { BarProps } from 'recharts';
import {
  PLANT_DETAIL_DATA,
  PLANT_SUMMARY_DATA,
  type PlantName,
  type PlantSummaryPoint,
} from '@/lib/forecast-data';

type PlantBarClickHandler = NonNullable<
  BarProps<PlantSummaryPoint, number>['onClick']
>;

const isPlantSummaryPoint = (value: unknown): value is PlantSummaryPoint => {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const point = value as Partial<PlantSummaryPoint>;
  return typeof point.name === 'string' && typeof point.value === 'number';
};

export default function PlantForecastChart() {
  const [selectedPlant, setSelectedPlant] = useState<PlantName | null>(null);

  const handlePlantClick: PlantBarClickHandler = (bar) => {
    const payload: unknown = bar.payload;

    if (isPlantSummaryPoint(payload)) {
      setSelectedPlant(payload.name);
    }
  };

  return (
    <Box
      component="section"
      aria-label="Plant forecast demand"
      sx={{ padding: { xs: '0 16px 32px', md: '0 40px 40px' } }}
    >
      <Typography
        sx={{
          color: 'text.primary',
          fontSize: 20,
          fontWeight: 600,
          marginBottom: 3,
        }}
      >
        Forecast Demand By Plant
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gap: 3,
          gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' },
        }}
      >
        <Card
          sx={{
            borderRadius: 1,
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          }}
        >
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={PLANT_SUMMARY_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis
                  dataKey="name"
                  stroke="#999"
                  style={{ fontSize: '12px' }}
                />
                <YAxis stroke="#999" style={{ fontSize: '12px' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                  }}
                  cursor={{ fill: 'rgba(25, 118, 210, 0.08)' }}
                />
                <Bar
                  dataKey="value"
                  fill="#1976d2"
                  radius={[8, 8, 0, 0]}
                  onClick={handlePlantClick}
                  cursor="pointer"
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {selectedPlant ? (
          <Card
            sx={{
              borderRadius: 1,
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            }}
          >
            <CardContent>
              <Box
                sx={{
                  alignItems: 'center',
                  display: 'flex',
                  gap: 2,
                  justifyContent: 'space-between',
                  marginBottom: 2,
                }}
              >
                <Typography
                  sx={{
                    color: 'text.primary',
                    fontSize: 16,
                    fontWeight: 600,
                  }}
                >
                  Month Actual vs Predicted - {selectedPlant}
                </Typography>
                <Button
                  size="small"
                  variant="outlined"
                  onClick={() => setSelectedPlant(null)}
                >
                  Clear
                </Button>
              </Box>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={PLANT_DETAIL_DATA[selectedPlant]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis
                    dataKey="month"
                    stroke="#999"
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis stroke="#999" style={{ fontSize: '12px' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #ccc',
                      borderRadius: '4px',
                    }}
                  />
                  <Legend wrapperStyle={{ paddingTop: '15px' }} />
                  <Line
                    type="monotone"
                    dataKey="actual"
                    stroke="#1976d2"
                    strokeWidth={2}
                    dot={false}
                    name="Actual"
                  />
                  <Line
                    type="monotone"
                    dataKey="predicted"
                    stroke="#f57c00"
                    strokeWidth={2}
                    dot={false}
                    name="Predicted"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        ) : (
          <Card
            sx={{
              alignItems: 'center',
              backgroundColor: 'grey.50',
              borderRadius: 1,
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              display: 'flex',
              justifyContent: 'center',
              minHeight: 350,
              padding: 2,
            }}
          >
            <Typography
              sx={{
                color: 'text.secondary',
                fontSize: 16,
                textAlign: 'center',
              }}
            >
              Click on a plant bar to view Month Actual vs Predicted data
            </Typography>
          </Card>
        )}
      </Box>
    </Box>
  );
}
