import React from 'react';
import { useTheme } from '@mui/material/styles';
import {
    Box,
    Stack,
    OutlinedInput,
    InputAdornment,
    Select,
    MenuItem,
    IconButton
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';

const InstituteFilterBar = ({
    searchQuery,
    onSearchChange,
    zone,
    onZoneChange,
    status,
    onStatusChange
}) => {
    const theme = useTheme();

    return (
        <Box sx={{ bgcolor: theme.palette.common.white, py: 2, px: 3, borderRadius: 2, mb: 3, border: '1px solid', borderColor: 'divider' }}>
            <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
                <OutlinedInput
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search by Name, ID, or Address..."
                    size="small"
                    sx={{
                        width: 450,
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

                <Stack direction="row" spacing={1.5} alignItems="center">
                    <Select
                        value={zone}
                        onChange={(e) => onZoneChange(e.target.value)}
                        size="small"
                        sx={{
                            minWidth: 160,
                            bgcolor: '#f8fafc',
                            '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                            borderRadius: 2
                        }}
                    >
                        <MenuItem value="All">All Zones</MenuItem>
                        <MenuItem value="North Zone">North Zone</MenuItem>
                        <MenuItem value="South Zone">South Zone</MenuItem>
                        <MenuItem value="East Zone">East Zone</MenuItem>
                        <MenuItem value="West Zone">West Zone</MenuItem>
                        <MenuItem value="Central Zone">Central Zone</MenuItem>
                    </Select>

                    <Select
                        value={status}
                        onChange={(e) => onStatusChange(e.target.value)}
                        size="small"
                        sx={{
                            minWidth: 140,
                            bgcolor: '#f8fafc',
                            '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                            borderRadius: 2
                        }}
                    >
                        <MenuItem value="All">All Status</MenuItem>
                        <MenuItem value="Active">Active</MenuItem>
                        <MenuItem value="Audit">Audit</MenuItem>
                        <MenuItem value="Inactive">Inactive</MenuItem>
                    </Select>

                    <IconButton size="small">
                        <FilterListIcon fontSize="small" />
                    </IconButton>
                </Stack>
            </Stack>
        </Box>
    );
};

export default InstituteFilterBar;