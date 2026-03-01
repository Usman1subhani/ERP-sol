import React from 'react';
import {
    Box,
    Stack,
    OutlinedInput,
    InputAdornment,
    FormControl,
    Select,
    MenuItem,
    Button,
    Typography
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import TuneIcon from '@mui/icons-material/Tune';

const RouteFilterBar = ({ onSearch, statusFilter, onStatusChange, driverFilter, onDriverChange, vehicleFilter, onVehicleChange }) => {
    return (
        <Box sx={{ bgcolor: 'white', p: 2, borderRadius: 2, mb: 3, border: '1px solid', borderColor: 'divider' }}>
            <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
                <Stack direction="row" spacing={2} alignItems="center" sx={{ flexGrow: 1 }}>
                    <OutlinedInput
                        size="small"
                        placeholder="Search Route ID, Driver, or Stop..."
                        startAdornment={
                            <InputAdornment position="start">
                                <SearchIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                            </InputAdornment>
                        }
                        sx={{ width: 300, bgcolor: '#f8fafc', borderRadius: 2 }}
                        onChange={(e) => onSearch(e.target.value)}
                    />

                    <FormControl size="small" sx={{ minWidth: 120 }}>
                        <Select
                            value={statusFilter}
                            onChange={(e) => onStatusChange(e.target.value)}
                            displayEmpty
                            sx={{ borderRadius: 2, bgcolor: '#f8fafc' }}
                        >
                            <MenuItem value="All">Status: All</MenuItem>
                            <MenuItem value="Active">Active</MenuItem>
                            <MenuItem value="Pending">Pending</MenuItem>
                            <MenuItem value="Inactive">Inactive</MenuItem>
                            <MenuItem value="Delayed">Delayed</MenuItem>
                        </Select>
                    </FormControl>

                    <FormControl size="small" sx={{ minWidth: 120 }}>
                        <Select
                            value={driverFilter}
                            onChange={(e) => onDriverChange(e.target.value)}
                            displayEmpty
                            sx={{ borderRadius: 2, bgcolor: '#f8fafc' }}
                        >
                            <MenuItem value="All">Driver: All</MenuItem>
                            <MenuItem value="Assigned">Assigned</MenuItem>
                            <MenuItem value="Unassigned">Unassigned</MenuItem>
                        </Select>
                    </FormControl>

                    <FormControl size="small" sx={{ minWidth: 140 }}>
                        <Select
                            value={vehicleFilter}
                            onChange={(e) => onVehicleChange(e.target.value)}
                            displayEmpty
                            sx={{ borderRadius: 2, bgcolor: '#f8fafc' }}
                        >
                            <MenuItem value="All">Vehicle Type: All</MenuItem>
                            <MenuItem value="Bus">Bus</MenuItem>
                            <MenuItem value="Van">Van</MenuItem>
                        </Select>
                    </FormControl>
                </Stack>

                {/* <Button
                    variant="text"
                    startAdornment={<TuneIcon />}
                    sx={{ color: 'text.secondary', fontWeight: 600, textTransform: 'none' }}
                >
                    <TuneIcon sx={{ mr: 1, fontSize: '1.25rem' }} />
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>Advanced Filters</Typography>
                </Button> */}
            </Stack>
        </Box>
    );
};

export default RouteFilterBar;
