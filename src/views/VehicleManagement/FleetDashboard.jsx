import React from 'react';

// material-ui
import { useTheme } from '@mui/material/styles';
import {
    Grid,
    Typography,
    Box,
    Stack,
    Button,
    TextField,
    InputAdornment
} from '@mui/material';

// project imports
import FleetStatsCards from 'components/vehicle-management/dashboard/FleetStatsCards';
import FleetStatusDonut from 'components/vehicle-management/dashboard/FleetStatusDonut';
import FleetLiveMap from 'components/vehicle-management/dashboard/FleetLiveMap';
import CriticalAlerts from 'components/vehicle-management/dashboard/CriticalAlerts';
import UpcomingInspectionsTable from 'components/vehicle-management/dashboard/UpcomingInspectionsTable';
import { QuickActions, RecentActivity } from 'components/vehicle-management/dashboard/DashboardSidePanel';
import { GRID_SPACING } from 'config';

// icons
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';

const FleetDashboard = () => {
    const theme = useTheme();

    return (
        <Box>
            {/* Header Section */}
            {/* <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 4 }}>
                <Box>
                    <Typography variant="h2" sx={{ fontWeight: 800, mb: 1 }}>Vehicle Fleet Overview</Typography>
                    <Typography variant="subtitle1" color="textSecondary" sx={{ fontWeight: 500 }}>
                        Real-time status and operational metrics for the entire fleet.
                    </Typography>
                </Box>
                <Stack direction="row" spacing={2} alignItems="center">
                    <TextField
                        placeholder="Search vehicle ID or driver..."
                        size="small"
                        sx={{
                            width: 300,
                            bgcolor: theme.palette.common.white,
                            '& .MuiOutlinedInput-root': {
                                borderRadius: 2.5
                            }
                        }}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon fontSize="small" color="disabled" />
                                </InputAdornment>
                            ),
                        }}
                    />
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        sx={{
                            borderRadius: 2.5,
                            px: 3,
                            py: 1,
                            textTransform: 'none',
                            fontWeight: 700,
                            boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)'
                        }}
                    >
                        Add Vehicle
                    </Button>
                </Stack>
            </Stack> */}

            <Grid container spacing={GRID_SPACING}>
                {/* Stats row */}
                <Grid size={{ xs: 12, sm: 6, lg: 12 }}>
                    <FleetStatsCards />
                </Grid>

                {/* Middle row: Chart and Map */}
                <Grid size={{ xs: 12, lg: 8 }}>
                    <FleetStatusDonut />
                </Grid>
                <Grid size={{ xs: 12, lg: 4 }}>
                    <Stack spacing={3}>
                        <FleetLiveMap />
                        <CriticalAlerts />
                    </Stack>

                </Grid>

                {/* Bottom row: Inspections and Alerts/Actions */}
                <Grid size={{ xs: 12, lg: 12 }}>
                    <UpcomingInspectionsTable />
                </Grid>
                <Grid size={{ xs: 12, lg: 4 }}>
                    <Stack spacing={3}>
                        {/* <QuickActions /> */}
                        {/* <RecentActivity /> */}
                    </Stack>
                </Grid>
            </Grid>
        </Box>
    );
};

export default FleetDashboard;
