import React from 'react';
import {
    Box,
    Stack,
    OutlinedInput,
    Select,
    MenuItem,
    FormControl,
    Button,
    Typography,
    InputAdornment
} from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import FilterListIcon from '@mui/icons-material/FilterList';

const RouteLogFilterBar = ({
    searchQuery,
    onSearchChange,
    driverFilter,
    onDriverChange,
    vehicleFilter,
    onVehicleChange
}) => {
    return (
        <Box sx={{ bgcolor: 'white', p: 2, borderRadius: 2, mb: 3, border: '1px solid', borderColor: 'divider' }}>
            <Stack direction="row" spacing={2} alignItems="center">
                {/* Simulated Date Picker */}
                {/* <Box sx={{
                    bgcolor: '#f8fafc',
                    px: 2,
                    py: 1,
                    borderRadius: 2,
                    display: 'flex',
                    alignItems: 'center',
                    border: '1px solid',
                    borderColor: 'divider',
                    cursor: 'pointer',
                    minWidth: 220
                }}>
                    <CalendarTodayIcon fontSize="small" sx={{ mr: 1.5, color: 'text.secondary' }} />
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>Oct 24, 2023 - Oct 25, 2023</Typography>
                </Box> */}

                <OutlinedInput
                    placeholder="Route ID"
                    size="small"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    sx={{ width: 140, borderRadius: 2, bgcolor: '#f8fafc', '& .MuiOutlinedInput-notchedOutline': { borderColor: 'divider' } }}
                />

                <FormControl size="small" sx={{ minWidth: 140 }}>
                    <Select
                        value={driverFilter}
                        onChange={(e) => onDriverChange(e.target.value)}
                        displayEmpty
                        sx={{ borderRadius: 2, bgcolor: '#f8fafc', '& .MuiOutlinedInput-notchedOutline': { borderColor: 'divider' } }}
                    >
                        <MenuItem value="All">All Drivers</MenuItem>
                        <MenuItem value="John Doe">John Doe</MenuItem>
                        <MenuItem value="Jane Smith">Jane Smith</MenuItem>
                    </Select>
                </FormControl>

                <FormControl size="small" sx={{ minWidth: 140 }}>
                    <Select
                        value={vehicleFilter}
                        onChange={(e) => onVehicleChange(e.target.value)}
                        displayEmpty
                        sx={{ borderRadius: 2, bgcolor: '#f8fafc', '& .MuiOutlinedInput-notchedOutline': { borderColor: 'divider' } }}
                    >
                        <MenuItem value="All">All Vehicles</MenuItem>
                        <MenuItem value="Truck 45">Truck 45</MenuItem>
                        <MenuItem value="Van 05">Van 05</MenuItem>
                    </Select>
                </FormControl>

                <Box sx={{ flexGrow: 1 }} />

                {/* <Button
                    variant="text"
                    startIcon={<FilterListIcon />}
                    sx={{ textTransform: 'none', fontWeight: 600, color: 'primary.main' }}
                >
                    More Filters
                </Button> */}
            </Stack>
        </Box>
    );
};

export default RouteLogFilterBar;
