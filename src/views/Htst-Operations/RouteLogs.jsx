import React, { useState, useMemo } from 'react';
import {
    Box,
    Typography,
    Stack,
    Button,
    Grid
} from '@mui/material';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import AddIcon from '@mui/icons-material/Add';

// project imports
import RouteLogStats from 'components/Htst-Operation/Route Logs/RouteLogStats';
import RouteLogFilterBar from 'components/Htst-Operation/Route Logs/RouteLogFilterBar';
import RouteLogTable from 'components/Htst-Operation/Route Logs/RouteLogTable';
import RouteLogDetailsPanel from 'components/Htst-Operation/Route Logs/RouteLogDetailsPanel';
import { ROUTE_LOGS_DATA } from 'components/Htst-Operation/Route Logs/data/routeLogData';

const RouteLogs = () => {
    // State
    const [searchQuery, setSearchQuery] = useState('');
    const [driverFilter, setDriverFilter] = useState('All');
    const [vehicleFilter, setVehicleFilter] = useState('All');
    const [selectedLog, setSelectedLog] = useState(null);

    // Filter Logic
    const filteredData = useMemo(() => {
        return ROUTE_LOGS_DATA.filter((item) => {
            const matchesSearch = item.id.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesDriver = driverFilter === 'All' || item.driver === driverFilter;
            const matchesVehicle = vehicleFilter === 'All' || item.vehicle === vehicleFilter;

            return matchesSearch && matchesDriver && matchesVehicle;
        });
    }, [searchQuery, driverFilter, vehicleFilter]);

    const handleSelectLog = (log) => {
        if (selectedLog?.id === log.id) {
            setSelectedLog(null);
        } else {
            setSelectedLog(log);
        }
    };

    const handleCloseProfile = () => {
        setSelectedLog(null);
    };

    return (
        <Box sx={{ p: 0 }}>
            {/* <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4, px: 2 }}>
                <Box>
                    <Typography variant="h2" sx={{ fontWeight: 800, mb: 0.5, color: '#1e293b', fontSize: '1.5rem' }}>Route Logs</Typography>
                    <Typography variant="subtitle1" color="textSecondary" sx={{ fontWeight: 500, fontSize: '0.875rem' }}>
                        Real-time transportation control and actual route execution times.
                    </Typography>
                </Box>
                <Stack direction="row" spacing={2}>
                    <Button
                        variant="outlined"
                        startIcon={<FileDownloadOutlinedIcon />}
                        sx={{
                            borderRadius: 2,
                            textTransform: 'none',
                            fontWeight: 700,
                            px: 3,
                            borderColor: 'divider',
                            color: 'text.primary',
                            bgcolor: 'white'
                        }}
                    >
                        Export
                    </Button>
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        sx={{
                            borderRadius: 2,
                            textTransform: 'none',
                            fontWeight: 700,
                            px: 3,
                            bgcolor: '#2563eb',
                            boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)'
                        }}
                    >
                        New Log
                    </Button>
                </Stack>
            </Stack> */}

            {/* Stats Section */}
            <Box sx={{ px: 2 }}>
                <RouteLogStats />
            </Box>

            {/* Filters Section */}
            <Box sx={{ px: 2 }}>
                <RouteLogFilterBar
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    driverFilter={driverFilter}
                    onDriverChange={setDriverFilter}
                    vehicleFilter={vehicleFilter}
                    onVehicleChange={setVehicleFilter}
                />
            </Box>

            <Grid container spacing={3} sx={{ px: 2 }}>
                {/* Table Section */}
                <Grid size={{ xs: 12, md: selectedLog ? 8 : 12 }} sx={{ transition: 'all 0.3s ease' }}>
                    <RouteLogTable
                        data={filteredData}
                        onSelectLog={handleSelectLog}
                        selectedLogId={selectedLog?.id}
                    />
                </Grid>

                {/* Details Panel Section */}
                {selectedLog && (
                    <Grid size={{ xs: 12, md: 4 }} sx={{ animation: 'slideInRight 0.3s ease' }}>
                        <RouteLogDetailsPanel
                            log={selectedLog}
                            onClose={handleCloseProfile}
                        />
                    </Grid>
                )}
            </Grid>

            <style>
                {`
                @keyframes slideInRight {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                `}
            </style>
        </Box>
    );
};

export default RouteLogs;
