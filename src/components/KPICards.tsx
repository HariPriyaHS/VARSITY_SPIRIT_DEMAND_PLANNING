'use client';

import AssignmentIcon from '@mui/icons-material/Assignment';
import InventoryIcon from '@mui/icons-material/Inventory';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import type { SvgIconComponent } from '@mui/icons-material';
import { Box, Card, CardContent, Typography } from '@mui/material';
import { formatUnits, KPI_METRICS, type KpiMetric } from '@/lib/forecast-data';

interface KpiToneConfig {
  icon: SvgIconComponent;
  color: string;
}

const KPI_TONE_CONFIG: Record<KpiMetric['tone'], KpiToneConfig> = {
  demand: {
    icon: TrendingUpIcon,
    color: '#1976d2',
  },
  inventory: {
    icon: InventoryIcon,
    color: '#388e3c',
  },
  purchaseOrder: {
    icon: AssignmentIcon,
    color: '#f57c00',
  },
  transit: {
    icon: LocalShippingIcon,
    color: '#c2185b',
  },
};

export default function KPICards() {
  return (
    <Box
      component="section"
      aria-label="Forecast KPI summary"
      sx={{ padding: { xs: '0 16px 24px', md: '0 40px 30px' } }}
    >
      <Box
        sx={{
          display: 'grid',
          gap: 2,
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        }}
      >
        {KPI_METRICS.map((kpi) => {
          const { color, icon: Icon } = KPI_TONE_CONFIG[kpi.tone];

          return (
            <Card
              key={kpi.id}
              sx={{
                borderRadius: 1,
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                transition: 'box-shadow 0.3s ease',
                '&:hover': {
                  boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
                },
              }}
            >
              <CardContent>
                <Box
                  sx={{
                    alignItems: 'flex-start',
                    display: 'flex',
                    justifyContent: 'space-between',
                  }}
                >
                  <Box>
                    <Typography
                      sx={{
                        color: 'text.secondary',
                        fontSize: 12,
                        fontWeight: 600,
                        letterSpacing: '0.5px',
                        marginBottom: 1,
                        textTransform: 'uppercase',
                      }}
                    >
                      {kpi.title}
                    </Typography>
                    <Typography
                      sx={{
                        color: 'text.primary',
                        fontSize: 24,
                        fontWeight: 700,
                      }}
                    >
                      {formatUnits(kpi.value)}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      alignItems: 'center',
                      backgroundColor: `${color}20`,
                      borderRadius: 1,
                      color,
                      display: 'flex',
                      height: 48,
                      justifyContent: 'center',
                      width: 48,
                    }}
                  >
                    <Icon aria-hidden="true" />
                  </Box>
                </Box>
              </CardContent>
            </Card>
          );
        })}
      </Box>
    </Box>
  );
}
