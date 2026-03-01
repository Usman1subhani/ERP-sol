import React from 'react';
import { Stack, TextField, InputAdornment, Button, MenuItem, Select, FormControl, Typography, Box } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';

const FilterBar = () => {
    return (
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} mb={4} justifyContent="space-between">
            <TextField
                placeholder="Search departments by name, head or location..."
                size="small"
                fullWidth
                sx={{
                    bgcolor: 'background.paper',
                    borderRadius: 2,
                    '& .MuiOutlinedInput-root': {
                        color: 'text.primary',
                        '& fieldset': { border: 'none' },
                    },
                    maxWidth: { md: 500 }
                }}
                InputProps={{
                    startAdornment: (
                        <InputAdornment position="start">
                            <SearchIcon color="action" />
                        </InputAdornment>
                    ),
                }}
            />

            <Stack direction="row" spacing={2}>
                <Box sx={{ display: 'flex', alignItems: 'center', bgcolor: 'background.paper', px: 2, borderRadius: 2 }}>
                    <Typography variant="caption" color="textSecondary" mr={1} fontWeight="bold">TYPE :</Typography>
                    <Select
                        defaultValue="All"
                        variant="standard"
                        disableUnderline
                        sx={{ color: 'text.primary', fontSize: '0.875rem' }}
                    >
                        <MenuItem value="All">All</MenuItem>
                        <MenuItem value="Internal">Internal</MenuItem>
                        <MenuItem value="External">External</MenuItem>
                    </Select>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', bgcolor: 'background.paper', px: 2, borderRadius: 2 }}>
                    <Typography variant="caption" color="textSecondary" mr={1} fontWeight="bold">HEAD :</Typography>
                    <Select
                        defaultValue="Any"
                        variant="standard"
                        disableUnderline
                        sx={{ color: 'text.primary', fontSize: '0.875rem' }}
                    >
                        <MenuItem value="Any">Any</MenuItem>
                        <MenuItem value="Assigned">Assigned</MenuItem>
                        <MenuItem value="Unassigned">Unassigned</MenuItem>
                    </Select>
                </Box>

                <Button
                    variant="contained"
                    sx={{
                        minWidth: 48,
                        bgcolor: 'primary.main',
                        color: 'white',
                        '&:hover': { bgcolor: 'primary.dark' }
                    }}
                >
                    <FilterListIcon />
                </Button>
            </Stack>
        </Stack>
    );
};

export default FilterBar;
