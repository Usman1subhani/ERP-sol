import React from 'react';
import { Box, Grid } from '@mui/material';

// Project imports
import DashboardStats from 'components/Htst-Operation/dashboard/DashboardStats';
import ActiveFleetMap from 'components/Htst-Operation/dashboard/ActiveFleetMap';
import LiveOperations from 'components/Htst-Operation/dashboard/LiveOperations';
import ActiveRoutesOverview from 'components/Htst-Operation/dashboard/ActiveRoutesOverview';
import FinancialSnapshot from 'components/Htst-Operation/dashboard/FinancialSnapshot';
import { DASHBOARD_STATS, MAP_FILTERS, LIVE_OPERATIONS, ACTIVE_ROUTES, FINANCIAL_SNAPSHOT } from 'components/Htst-Operation/dashboard/data/dashboardData';

const HtstDashboard = () => {
    return (
        <Box>
            {/* Stats Cards Row */}
            <DashboardStats stats={DASHBOARD_STATS} />

            {/* Map and Live Operations Row */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, md: 8 }}>
                    <ActiveFleetMap filters={MAP_FILTERS} />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <LiveOperations operations={LIVE_OPERATIONS} />
                </Grid>
            </Grid>

            {/* Routes Overview and Financial Snapshot Row */}
            <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 8 }}>
                    <ActiveRoutesOverview routes={ACTIVE_ROUTES} />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <FinancialSnapshot data={FINANCIAL_SNAPSHOT} />
                </Grid>
            </Grid>
        </Box>
    );
};

export default HtstDashboard;
