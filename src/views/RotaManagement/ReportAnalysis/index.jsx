// material-ui
import Grid from '@mui/material/Grid';
import { Typography, Stack } from '@mui/material';

// project imports
import ReportCard from 'components/cards/ReportCard';
import ActionCenter from 'components/rota-management/reports-analytics/ActionCenter';
import { LeaveOverview, LeaveDistribution } from 'components/rota-management/reports-analytics/LeaveSection';
import { OvertimeTrendCard, FulfillmentCard } from 'components/rota-management/reports-analytics/OvertimeInsights';
import { TopContributorsTable, PendingVsApprovedTable } from 'components/rota-management/reports-analytics/TablesSection';
import { GRID_SPACING } from 'config';

// data
import { reportCardData } from './data/report-card-data';
import { actionCenterData } from './data/action-center-data';
import { contributorsData, pendingVsApprovedData } from './data/tables-section-data';
import { overtimeTrendSeries, fulfillmentSeries } from './data/overtime-insights-data';
import { upcomingLeaves, leaveAlerts, leaveDistributionSeries } from './data/leave-section-data';

// ==============================|| REPORT ANALYSIS ||============================== //

const ReportAnalytics = () => {
    return (
        <Grid container spacing={GRID_SPACING}>
            <Grid size={12}>
                <ActionCenter items={actionCenterData} />
            </Grid>
            {reportCardData.map((data, index) => (
                <Grid key={index} size={{ xs: 12, sm: 6, lg: 3 }}>
                    <ReportCard {...data} />
                </Grid>
            ))}
            <Grid size={{ xs: 12, md: 7 }}>
                <LeaveOverview upcoming={upcomingLeaves} alerts={leaveAlerts} />
            </Grid>
            <Grid size={{ xs: 12, md: 5 }}>
                <LeaveDistribution series={leaveDistributionSeries} />
            </Grid>

            {/* Overtime Insights Section */}
            <Grid size={12} sx={{ mt: 2 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                    <Typography variant="h5" sx={{ fontWeight: 700 }}>Overtime Insights</Typography>
                </Stack>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
                <OvertimeTrendCard series={overtimeTrendSeries} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
                <FulfillmentCard series={fulfillmentSeries} />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
                <TopContributorsTable data={contributorsData} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
                <PendingVsApprovedTable data={pendingVsApprovedData} />
            </Grid>
        </Grid>
    );
};

export default ReportAnalytics;
