'use client';

import Image from 'next/image';
import { Box, Typography } from '@mui/material';

export default function Header() {
  return (
    <Box
      component="header"
      sx={{
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
        borderBottom: '1px solid #e0e0e0',
        display: 'grid',
        gap: { xs: 1, sm: 3 },
        gridTemplateColumns: { xs: '1fr', sm: '120px minmax(0, 1fr) 120px' },
        padding: { xs: '20px 16px', sm: '20px 40px' },
      }}
    >
      <Box
        sx={{
          alignItems: 'center',
          display: 'flex',
          justifyContent: { xs: 'center', sm: 'flex-start' },
        }}
      >
        <Box sx={{ height: 80, position: 'relative', width: 80 }}>
          <Image
            src="/varsity-brands-logo.svg"
            alt="Varsity Brands"
            fill
            priority
            sizes="80px"
            style={{ objectFit: 'contain' }}
          />
        </Box>
      </Box>
      <Typography
        component="h1"
        sx={{
          color: 'text.primary',
          fontSize: { xs: 24, md: 28 },
          fontWeight: 600,
          margin: 0,
          textAlign: 'center',
        }}
      >
        Supply Chain Forecasting Tool
      </Typography>
      <Box sx={{ display: { xs: 'none', sm: 'block' } }} />
    </Box>
  );
}
