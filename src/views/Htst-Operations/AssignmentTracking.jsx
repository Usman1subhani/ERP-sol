import React, { useState, useMemo } from 'react';
import {
    Box,
    Typography,
    Stack,
    Button,
    Grid
} from '@mui/material';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import PrintOutlinedIcon from '@mui/icons-material/PrintOutlined';

// project imports
import AssignmentStats from 'components/Htst-Operation/Assignment Tracking/AssignmentStats';
import AssignmentFilterBar from 'components/Htst-Operation/Assignment Tracking/AssignmentFilterBar';
import AssignmentTable from 'components/Htst-Operation/Assignment Tracking/AssignmentTable';
import AssignmentDetailsPanel from 'components/Htst-Operation/Assignment Tracking/AssignmentDetailsPanel';
import { ASSIGNMENTS_DATA } from 'components/Htst-Operation/Assignment Tracking/data/assignmentData';

const AssignmentTracking = () => {
    // State
    const [searchQuery, setSearchQuery] = useState('');
    const [routeFilter, setRouteFilter] = useState('All');
    const [driverFilter, setDriverFilter] = useState('All');
    const [vehicleFilter, setVehicleFilter] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [selectedAssignment, setSelectedAssignment] = useState(null);

    // Active Filters (applied)
    const [appliedFilters, setAppliedFilters] = useState({
        route: 'All',
        driver: 'All',
        vehicle: '',
        status: 'All'
    });

    // Filter Logic
    const filteredData = useMemo(() => {
        return ASSIGNMENTS_DATA.filter((item) => {
            const matchesRoute = appliedFilters.route === 'All' || item.route === appliedFilters.route;
            const matchesDriver = appliedFilters.driver === 'All' || item.driver === appliedFilters.driver;
            const matchesVehicle = !appliedFilters.vehicle || item.vehicle.toLowerCase().includes(appliedFilters.vehicle.toLowerCase());
            const matchesStatus = appliedFilters.status === 'All' || item.status === appliedFilters.status;

            return matchesRoute && matchesDriver && matchesVehicle && matchesStatus;
        });
    }, [appliedFilters]);

    const handleSelectAssignment = (assignment) => {
        if (selectedAssignment?.id === assignment.id) {
            setSelectedAssignment(null);
        } else {
            setSelectedAssignment(assignment);
        }
    };

    const handleCloseDetails = () => {
        setSelectedAssignment(null);
    };

    const handleApplyFilters = () => {
        setAppliedFilters({
            route: routeFilter,
            driver: driverFilter,
            vehicle: vehicleFilter,
            status: statusFilter
        });
    };

    const handleClearFilters = () => {
        setRouteFilter('All');
        setDriverFilter('All');
        setVehicleFilter('');
        setStatusFilter('All');
        setAppliedFilters({
            route: 'All',
            driver: 'All',
            vehicle: '',
            status: 'All'
        });
    };

    return (
        <Box sx={{ p: 2 }}>
            {/* Header Section */}
            {/* <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
                <Box>
                    <Typography variant="h2" sx={{ fontWeight: 800, mb: 0.5, color: '#1e293b', fontSize: '1.5rem' }}>
                        Assignments Tracking History
                    </Typography>
                    <Typography variant="subtitle1" color="textSecondary" sx={{ fontWeight: 500, fontSize: '0.875rem' }}>
                        Read-only audit view of historical route assignments.
                    </Typography>
                </Box>
                <Stack direction="row" spacing={2}>
                    <Button
                        variant="outlined"
                        startIcon={<PrintOutlinedIcon />}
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
                        Print
                    </Button>
                    <Button
                        variant="contained"
                        startIcon={<FileDownloadOutlinedIcon />}
                        sx={{
                            borderRadius: 2,
                            textTransform: 'none',
                            fontWeight: 700,
                            px: 3,
                            bgcolor: '#2563eb',
                            boxShadow: 'none',
                            '&:hover': { bgcolor: '#1d4ed8', boxShadow: 'none' }
                        }}
                    >
                        Export Data (PDF/Excel)
                    </Button>
                </Stack>
            </Stack> */}

            {/* Stats Section */}
            <AssignmentStats />
                
            {/* Filters Section */}
            <AssignmentFilterBar
                routeFilter={routeFilter}
                onRouteChange={setRouteFilter}
                driverFilter={driverFilter}
                onDriverChange={setDriverFilter}
                vehicleFilter={vehicleFilter}
                onVehicleChange={setVehicleFilter}
                statusFilter={statusFilter}
                onStatusChange={setStatusFilter}
                onClear={handleClearFilters}
                onApply={handleApplyFilters}
            />

            {/* Main Content Grid */}
            <Grid container spacing={3}>
                {/* Table Section */}
                <Grid size={{ xs: 12, md: selectedAssignment ? 8 : 12 }} sx={{ transition: 'all 0.3s ease' }}>
                    <AssignmentTable
                        data={filteredData}
                        onSelectAssignment={handleSelectAssignment}
                        selectedAssignmentId={selectedAssignment?.id}
                    />
                </Grid>

                {/* Details Panel Section */}
                {selectedAssignment && (
                    <Grid size={{ xs: 12, md: 4 }} sx={{ animation: 'slideInRight 0.3s ease' }}>
                        <AssignmentDetailsPanel
                            assignment={selectedAssignment}
                            onClose={handleCloseDetails}
                        />
                    </Grid>
                )}
            </Grid>

            {/* Animations */}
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

export default AssignmentTracking;
