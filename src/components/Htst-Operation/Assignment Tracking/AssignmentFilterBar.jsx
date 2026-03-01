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

const AssignmentFilterBar = ({
    searchQuery,
    onSearchChange,
    routeFilter,
    onRouteChange,
    driverFilter,
    onDriverChange,
    vehicleFilter,
    onVehicleChange,
    statusFilter,
    onStatusChange,
    onClear,
    onApply
}) => {
    return (
        <Box sx={{ bgcolor: 'white', p: 2, borderRadius: 2, mb: 3, border: '1px solid', borderColor: 'divider' }}>
            <Stack direction="row" spacing={2} alignItems="center">
                {/* Date Filter
                <Box sx={{
                    bgcolor: '#f8fafc',
                    px: 1.5,
                    py: 1,
                    borderRadius: 2,
                    display: 'flex',
                    alignItems: 'center',
                    border: '1px solid',
                    borderColor: 'divider',
                    cursor: 'pointer',
                    minWidth: 160
                }}>
                    <CalendarTodayIcon fontSize="small" sx={{ mr: 1, color: 'text.secondary', fontSize: '1rem' }} />
                    <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.75rem' }}>Select Date</Typography>
                </Box> */}

                {/* Route Filter */}
                <FormControl size="small" sx={{ minWidth: 140 }}>
                    <Select
                        value={routeFilter}
                        onChange={(e) => onRouteChange(e.target.value)}
                        displayEmpty
                        sx={{ borderRadius: 2, bgcolor: '#f8fafc', fontSize: '0.75rem', '& .MuiOutlinedInput-notchedOutline': { borderColor: 'divider' } }}
                    >
                        <MenuItem value="All">All Routes</MenuItem>
                        <MenuItem value="Route A-12">Route A-12</MenuItem>
                        <MenuItem value="Route B-05">Route B-05</MenuItem>
                        <MenuItem value="Route C-99">Route C-99</MenuItem>
                    </Select>
                </FormControl>

                {/* Driver Filter */}
                <FormControl size="small" sx={{ minWidth: 140 }}>
                    <Select
                        value={driverFilter}
                        onChange={(e) => onDriverChange(e.target.value)}
                        displayEmpty
                        sx={{ borderRadius: 2, bgcolor: '#f8fafc', fontSize: '0.75rem', '& .MuiOutlinedInput-notchedOutline': { borderColor: 'divider' } }}
                    >
                        <MenuItem value="All">All Drivers</MenuItem>
                        <MenuItem value="John Smith">John Smith</MenuItem>
                        <MenuItem value="Maria Garcia">Maria Garcia</MenuItem>
                        <MenuItem value="David Kim">David Kim</MenuItem>
                    </Select>
                </FormControl>

                {/* Vehicle Filter */}
                <OutlinedInput
                    placeholder="Vehicle ID"
                    size="small"
                    value={vehicleFilter}
                    onChange={(e) => onVehicleChange(e.target.value)}
                    sx={{ width: 140, borderRadius: 2, bgcolor: '#f8fafc', fontSize: '0.75rem', '& .MuiOutlinedInput-notchedOutline': { borderColor: 'divider' } }}
                />

                {/* Status Filter */}
                <FormControl size="small" sx={{ minWidth: 140 }}>
                    <Select
                        value={statusFilter}
                        onChange={(e) => onStatusChange(e.target.value)}
                        displayEmpty
                        sx={{ borderRadius: 2, bgcolor: '#f8fafc', fontSize: '0.75rem', '& .MuiOutlinedInput-notchedOutline': { borderColor: 'divider' } }}
                    >
                        <MenuItem value="All">All Statuses</MenuItem>
                        <MenuItem value="Completed">Completed</MenuItem>
                        <MenuItem value="Cancelled">Cancelled</MenuItem>
                    </Select>
                </FormControl>

                <Box sx={{ flexGrow: 1 }} />

                <Button
                    onClick={onClear}
                    sx={{ textTransform: 'none', fontWeight: 600, color: 'text.secondary', fontSize: '0.75rem' }}
                >
                    Clear
                </Button>
                <Button
                    variant="contained"
                    onClick={onApply}
                    sx={{
                        borderRadius: 2,
                        textTransform: 'none',
                        fontWeight: 700,
                        px: 3,
                        bgcolor: 'primary.main',
                        fontSize: '0.75rem',
                        boxShadow: 'none',
                        '&:hover': { bgcolor: '#1d4ed8', boxShadow: 'none' }
                    }}
                >
                    Apply
                </Button>
            </Stack>
        </Box>
    );
};

export default AssignmentFilterBar;
