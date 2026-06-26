'use client';

import { useState } from 'react';
import { Box, Card, CardContent, Paper, Typography } from '@mui/material';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { BarProps } from 'recharts';
import {
  formatUnits,
  MONTHLY_DEMAND_DATA,
  PLANT_DEMAND_DATA,
  type MonthlyDemandPoint,
} from '@/lib/forecast-data';

type MonthlyDemandBarClickHandler = NonNullable<
  BarProps<MonthlyDemandPoint, number>['onClick']
>;

const PLANT_COLORS = ['#1976d2', '#388e3c', '#f57c00'] as const;
const MAX_PLANT_DEMAND = 5000;

const isMonthlyDemandPoint = (value: unknown): value is MonthlyDemandPoint => {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const point = value as Partial<MonthlyDemandPoint>;
  return (
    typeof point.month === 'string' &&
    typeof point.lastYearActual === 'number' &&
    typeof point.predicted === 'number'
  );
};

export default function DemandByPlant() {
  const [selectedBar, setSelectedBar] = useState<MonthlyDemandPoint | null>(
    null,
  );

  const handleBarClick: MonthlyDemandBarClickHandler = (bar) => {
    const payload: unknown = bar.payload;

    if (isMonthlyDemandPoint(payload)) {
      setSelectedBar(payload);
    }
  };

  return (
    <Box
      component="section"
      aria-label="Forecast demand by plant"
      sx={{ padding: { xs: '24px 16px 32px', md: '30px 40px 40px' } }}
    >
      <Typography
        sx={{
          color: 'text.primary',
          fontSize: 20,
          fontWeight: 600,
          marginBottom: 2.5,
        }}
      >
        Forecast Demand By Plant
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gap: 3,
          gridTemplateColumns: { xs: '1fr', lg: '1fr 1.5fr' },
        }}
      >
        <Card sx={{ borderRadius: 1, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <CardContent>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {PLANT_DEMAND_DATA.map((item, index) => (
                <Box
                  key={item.plant}
                  sx={{
                    backgroundColor: 'grey.50',
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 1,
                    padding: 2,
                  }}
                >
                  <Box
                    sx={{
                      alignItems: 'center',
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: 1,
                    }}
                  >
                    <Typography
                      sx={{
                        color: 'text.primary',
                        fontSize: 14,
                        fontWeight: 600,
                      }}
                    >
                      {item.plant}
                    </Typography>
                    <Typography
                      sx={{
                        color: PLANT_COLORS[index],
                        fontSize: 16,
                        fontWeight: 700,
                      }}
                    >
                      {formatUnits(item.demand)}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      backgroundColor: 'grey.300',
                      borderRadius: 0.5,
                      height: 8,
                      overflow: 'hidden',
                      width: '100%',
                    }}
                  >
                    <Box
                      sx={{
                        backgroundColor: PLANT_COLORS[index],
                        height: '100%',
                        transition: 'width 0.3s ease',
                        width: `${(item.demand / MAX_PLANT_DEMAND) * 100}%`,
                      }}
                    />
                  </Box>
                </Box>
              ))}
            </Box>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 1, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <CardContent>
            <Typography
              sx={{
                color: 'text.primary',
                fontSize: 16,
                fontWeight: 600,
                marginBottom: 2,
              }}
            >
              Month Actual vs Predicted
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={MONTHLY_DEMAND_DATA}
                margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
              >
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
                <Bar
                  dataKey="lastYearActual"
                  fill="#1976d2"
                  name="Last Year Actual"
                  onClick={handleBarClick}
                  radius={[4, 4, 0, 0]}
                  cursor="pointer"
                />
                <Bar
                  dataKey="predicted"
                  fill="#f57c00"
                  name="Predicted"
                  onClick={handleBarClick}
                  radius={[4, 4, 0, 0]}
                  cursor="pointer"
                />
              </BarChart>
            </ResponsiveContainer>

            {selectedBar && (
              <Paper
                sx={{
                  backgroundColor: 'grey.50',
                  border: '1px solid',
                  borderColor: 'divider',
                  marginTop: 2,
                  padding: 2,
                }}
              >
                <Typography
                  sx={{
                    color: 'text.primary',
                    fontSize: 14,
                    fontWeight: 600,
                    marginBottom: 1,
                  }}
                >
                  Selected Month Details
                </Typography>
                <Box
                  sx={{
                    display: 'grid',
                    gap: 2,
                    gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                  }}
                >
                  <Metric label="Month" value={selectedBar.month} />
                  <Metric
                    label="Last Year Actual"
                    value={formatUnits(selectedBar.lastYearActual)}
                    valueColor="#1976d2"
                  />
                  <Metric
                    label="Predicted"
                    value={formatUnits(selectedBar.predicted)}
                    valueColor="#f57c00"
                  />
                  <Metric
                    label="Variance"
                    value={formatUnits(
                      selectedBar.lastYearActual - selectedBar.predicted,
                    )}
                    valueColor={
                      selectedBar.lastYearActual > selectedBar.predicted
                        ? '#d32f2f'
                        : '#388e3c'
                    }
                  />
                </Box>
              </Paper>
            )}
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}

function Metric({
  label,
  value,
  valueColor = '#333',
}: {
  label: string;
  value: string;
  valueColor?: string;
}) {
  return (
    <Box>
      <Typography sx={{ color: 'text.secondary', fontSize: 11, marginBottom: 0.5 }}>
        {label}
      </Typography>
      <Typography sx={{ color: valueColor, fontSize: 14, fontWeight: 600 }}>
        {value}
      </Typography>
    </Box>
  );
}
