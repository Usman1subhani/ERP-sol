import React from 'react';

// material-ui
import { Grid, Typography, Stack, Button, Box } from '@mui/material';

// project imports
import { GRID_SPACING } from 'config';
import FleetStats from 'components/Fleet_Management/dashboard/FleetStats';
import FuelConsumptionTrend from 'components/Fleet_Management/dashboard/FuelConsumptionTrend';
import CostTrend from 'components/Fleet_Management/dashboard/CostTrend';
import UtilizationDonut from 'components/Fleet_Management/dashboard/UtilizationDonut';
import TopConsumers from 'components/Fleet_Management/dashboard/TopConsumers';
import CriticalAlerts from 'components/Fleet_Management/dashboard/CriticalAlerts';

// data
import {
    fleetStatsData,
    fuelConsumptionTrend,
    costTrend,
    utilizationData,
    topConsumers,
    criticalAlerts
} from 'components/Fleet_Management/dashboard/data';

// assets
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import LocalGasStationOutlinedIcon from '@mui/icons-material/LocalGasStationOutlined';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import AddIcon from '@mui/icons-material/Add';

const FleetDashboard = () => {
    return (
        <Grid container spacing={GRID_SPACING}>
            {/* Header Section */}
            {/* <Grid item xs={12}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box>
                        <Typography variant="h2" sx={{ fontWeight: 700 }}>Fleet Overview</Typography>
                        <Typography variant="body1" color="textSecondary">Real-time snapshot of fleet health and performance.</Typography>
                    </Box>
                    <Stack direction="row" spacing={2}>
                        <Button variant="outlined" startIcon={<FileDownloadOutlinedIcon />} color="inherit" sx={{ textTransform: 'none', borderRadius: 2 }}>
                            View Reports
                        </Button>
                        <Button variant="outlined" startIcon={<LocalGasStationOutlinedIcon />} color="inherit" sx={{ textTransform: 'none', borderRadius: 2 }}>
                            Log Fuel
                        </Button>
                        <Button variant="outlined" startIcon={<CreditCardIcon />} color="inherit" sx={{ textTransform: 'none', borderRadius: 2 }}>
                            Assign Card
                        </Button>
                        <Button variant="contained" startIcon={<AddIcon />} sx={{ textTransform: 'none', borderRadius: 2 }}>
                            Add Vehicle
                        </Button>
                    </Stack>
                </Stack>
            </Grid> */}

            {/* Summary Stats */}
            <Grid size={{ lg: 12 }}>
                <FleetStats stats={fleetStatsData} />
            </Grid>
                
            {/* Trend Charts */}
            <Grid size={{ xs: 12, sm: 6, lg: 6 }}>
                <FuelConsumptionTrend data={fuelConsumptionTrend} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, lg: 6 }}>
                <CostTrend data={costTrend} />
            </Grid>

            {/* Bottom Row */}
            <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
                <UtilizationDonut data={utilizationData} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
                <TopConsumers data={topConsumers} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
                <CriticalAlerts alerts={criticalAlerts} />
            </Grid>
        </Grid>
    );
};

export default FleetDashboard;
