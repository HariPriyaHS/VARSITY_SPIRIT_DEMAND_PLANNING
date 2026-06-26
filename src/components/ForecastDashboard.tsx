'use client';

import { useState } from 'react';
import { Box } from '@mui/material';
import ForecastChart from '@/components/ForecastChart';
import Header from '@/components/Header';
import KPICards from '@/components/KPICards';
import PlantForecastChart from '@/components/PlantForecastChart';
import SearchSection from '@/components/SearchSection';
import type { ItemDetails } from '@/lib/sku';

export default function ForecastDashboard() {
  const [selectedItem, setSelectedItem] = useState<ItemDetails | null>(null);

  return (
    <Box
      component="main"
      sx={{
        backgroundColor: 'background.default',
        minHeight: '100vh',
      }}
    >
      <Header />
      <SearchSection onSearch={setSelectedItem} />

      {selectedItem && (
        <Box aria-label={`Forecast results for ${selectedItem.skuId}`}>
          <KPICards />
          <ForecastChart />
          <PlantForecastChart />
        </Box>
      )}
    </Box>
  );
}
