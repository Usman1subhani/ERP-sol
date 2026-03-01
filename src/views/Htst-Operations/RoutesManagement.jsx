import React, { useState, useMemo } from 'react';
import { Box, Typography, Button, Stack, Grid, Breadcrumbs, Link } from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import AddIcon from '@mui/icons-material/Add';

// Project imports
import RouteFilterBar from 'components/Htst-Operation/RoutesManagement/RouteFilterBar';
import RouteTable from 'components/Htst-Operation/RoutesManagement/RouteTable';
import RouteDetailsPanel from 'components/Htst-Operation/RoutesManagement/RouteDetailsPanel';
import { ROUTES_DATA } from 'components/Htst-Operation/RoutesManagement/data/routeManagementData';

const RoutesManagement = () => {
    const [selectedRoute, setSelectedRoute] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [driverFilter, setDriverFilter] = useState('All');
    const [vehicleFilter, setVehicleFilter] = useState('All');

    const handleSelectRoute = (route) => {
        if (selectedRoute?.id === route.id) {
            setSelectedRoute(null);
        } else {
            setSelectedRoute(route);
        }
    };

    const handleCloseDetails = () => {
        setSelectedRoute(null);
    };

    const filteredData = useMemo(() => {
        return ROUTES_DATA.filter(item => {
            const matchesSearch =
                item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.driver.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.stops.some(stop => stop.name.toLowerCase().includes(searchQuery.toLowerCase()));

            const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
            const matchesDriver = driverFilter === 'All' || (driverFilter === 'Assigned' ? item.driver !== 'Unassigned' : item.driver === 'Unassigned');
            const matchesVehicle = vehicleFilter === 'All' || item.vehicleType === vehicleFilter;

            return matchesSearch && matchesStatus && matchesDriver && matchesVehicle;
        });
    }, [searchQuery, statusFilter, driverFilter, vehicleFilter]);

    return (
        <Box sx={{ p: 3 }}>
            {/* Header Area */}
            {/* <Box sx={{ mb: 4 }}>
                <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} aria-label="breadcrumb" sx={{ mb: 1 }}>
                    <Link underline="hover" color="inherit" href="/" sx={{ fontSize: '0.75rem', fontWeight: 600 }}>
                        Operations
                    </Link>
                    <Typography color="text.primary" sx={{ fontSize: '0.75rem', fontWeight: 600 }}>
                        Routes
                    </Typography>
                </Breadcrumbs>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                    <Box>
                        <Typography variant="h2" sx={{ fontWeight: 800, mb: 0.5 }}>Routes Management</Typography>
                        <Typography variant="body2" color="textSecondary" sx={{ fontWeight: 500 }}>
                            Create, assign and optimize transport routes for daily operations.
                        </Typography>
                    </Box>
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        sx={{
                            bgcolor: '#2563eb',
                            px: 3,
                            py: 1,
                            borderRadius: 2,
                            textTransform: 'none',
                            fontWeight: 700,
                            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                        }}
                    >
                        Create New Route
                    </Button>
                </Stack>
            </Box> */}

            {/* Filter Bar */}
            <RouteFilterBar
                onSearch={setSearchQuery}
                statusFilter={statusFilter}
                onStatusChange={setStatusFilter}
                driverFilter={driverFilter}
                onDriverChange={setDriverFilter}
                vehicleFilter={vehicleFilter}
                onVehicleChange={setVehicleFilter}
            />

            {/* Main Content Grid */}
            <Grid container spacing={3}>  
                <Grid size={{ xs: 12, md: selectedRoute ? 8 : 12 }} sx={{ transition: 'all 0.3s ease' }}>
                    <RouteTable
                        data={filteredData}
                        onSelectRoute={handleSelectRoute}
                        selectedRouteId={selectedRoute?.id}
                    />
                </Grid>

                {selectedRoute && (
                    <Grid size ={{ xs: 12, md: 4 }} sx={{ animation: 'slideInRight 0.3s ease' }}>
                        <RouteDetailsPanel
                            route={selectedRoute}
                            onClose={handleCloseDetails}
                        />
                    </Grid>
                )}
            </Grid>

            {/* Animation Styles */}
            <style>
                {`
                    @keyframes slideInRight {
                        from { transform: translateX(100%); opacity: 0; }
                        to { transform: translateX(0); opacity: 1; }
                    }
                `}
            </style>
        </Box>
    );
};

export default RoutesManagement;
