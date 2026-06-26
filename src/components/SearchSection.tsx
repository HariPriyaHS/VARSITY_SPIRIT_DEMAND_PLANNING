'use client';

import type { ChangeEvent, FormEvent } from 'react';
import { useMemo, useState } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import { Box, Button, Paper, TextField, Typography } from '@mui/material';
import { parseSkuId, SKU_EXAMPLE, type ItemDetails } from '@/lib/sku';

interface SearchSectionProps {
  onSearch: (itemDetails: ItemDetails) => void;
}

export default function SearchSection({ onSearch }: SearchSectionProps) {
  const [skuId, setSkuId] = useState('');
  const [searchError, setSearchError] = useState('');
  const itemDetails = useMemo(() => parseSkuId(skuId), [skuId]);

  const handleSkuChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSkuId(event.target.value);
    setSearchError('');
  };

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (skuId.trim().length === 0) {
      setSearchError('Please provide a SKU ID.');
      return;
    }

    if (!itemDetails) {
      setSearchError(`Use the expected format, for example ${SKU_EXAMPLE}.`);
      return;
    }

    onSearch(itemDetails);
  };

  return (
    <Box
      component="section"
      aria-label="SKU search"
      sx={{
        padding: { xs: '24px 16px', md: '30px 40px' },
      }}
    >
      <Box
        component="form"
        onSubmit={handleSearch}
        noValidate
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          gap: 2,
          marginBottom: 3,
          maxWidth: 560,
        }}
      >
        <TextField
          id="sku-id"
          label="SKU ID"
          placeholder="Search for SKU ID"
          value={skuId}
          onChange={handleSkuChange}
          error={Boolean(searchError)}
          helperText={searchError}
          fullWidth
          autoComplete="off"
          sx={{
            '& .MuiOutlinedInput-root': {
              backgroundColor: 'background.paper',
            },
          }}
        />
        <Button
          type="submit"
          variant="outlined"
          startIcon={<SearchIcon />}
          sx={{
            alignSelf: { xs: 'stretch', sm: 'flex-start' },
            minHeight: 56,
          }}
        >
          Search
        </Button>
      </Box>

      {itemDetails && (
        <Paper
          sx={{
            backgroundColor: 'grey.50',
            border: '1px solid',
            borderColor: 'divider',
            padding: { xs: 2, md: 2.5 },
          }}
        >
          <Box
            sx={{
              display: 'grid',
              gap: 2,
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(3, minmax(0, 1fr))',
              },
            }}
          >
            <DetailItem label="House" value={itemDetails.house} />
            <DetailItem label="Item" value={itemDetails.item} />
            <DetailItem label="Color" value={itemDetails.color} />
          </Box>
        </Paper>
      )}
    </Box>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <Box>
      <Typography
        component="p"
        sx={{
          color: 'text.secondary',
          fontSize: 12,
          fontWeight: 600,
          marginBottom: 0.5,
          textTransform: 'uppercase',
        }}
      >
        {label}
      </Typography>
      <Typography
        component="p"
        sx={{
          color: 'text.primary',
          fontSize: 16,
          fontWeight: 600,
        }}
      >
        {value}
      </Typography>
    </Box>
  );
}
