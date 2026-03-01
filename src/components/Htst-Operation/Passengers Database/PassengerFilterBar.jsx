import React from 'react';
import { useTheme } from '@mui/material/styles';
import {
    Box,
    Stack,
    OutlinedInput,
    InputAdornment,
    Button,
    Switch,
    Typography,
    IconButton
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import SortIcon from '@mui/icons-material/Sort';

const PassengerFilterBar = ({ searchQuery, onSearchChange }) => {
    const theme = useTheme();

    return (
        <Box sx={{ bgcolor: 'white', p: 2, borderRadius: 2, mb: 3, border: '1px solid', borderColor: 'divider' }}>
            <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
                <OutlinedInput
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search by name, ID or contact..."
                    size="small"
                    sx={{
                        width: 350,
                        bgcolor: '#f8fafc',
                        '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                        borderRadius: 2
                    }}
                    startAdornment={
                        <InputAdornment position="start">
                            <SearchIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                        </InputAdornment>
                    }
                />

                {/* <Stack direction="row" spacing={2} alignItems="center">
                    <Button
                        variant="text"
                        startIcon={<FilterListIcon />}
                        sx={{ textTransform: 'none', fontWeight: 600, color: 'text.secondary' }}
                    >
                        Filters
                    </Button>
                    <Button
                        variant="text"
                        startIcon={<SortIcon />}
                        sx={{ textTransform: 'none', fontWeight: 600, color: 'text.secondary' }}
                    >
                        Sort
                    </Button>
                    <Stack direction="row" spacing={1} alignItems="center">
                        <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.secondary' }}>Privacy Mode</Typography>
                        <Switch size="small" />
                    </Stack>
                </Stack> */}
            </Stack>
        </Box>
    );
};

export default PassengerFilterBar;
