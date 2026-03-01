// material-ui
import Grid from '@mui/material/Grid';

// project imports
import ReportCard from 'components/cards/ReportCard';
import ActionCenter from 'components/rota-management/reports-analytics/ActionCenter';
import { LeaveOverview, LeaveDistribution } from 'components/rota-management/reports-analytics/LeaveSection';
import { OvertimeTrendCard, FulfillmentCard } from 'components/rota-management/reports-analytics/OvertimeInsights';
import { TopContributorsTable, PendingVsApprovedTable } from 'components/rota-management/reports-analytics/TablesSection';
import { Typography, Stack } from '@mui/material';
import { GRID_SPACING } from 'config';

// data
import { reportCardData } from './data/report-card-data';

// ==============================|| DASHBOARD DEFAULT ||============================== //

export default function Default() {
  return (
    <Grid container spacing={GRID_SPACING}>
      <Grid size={12}>
        <ActionCenter />
      </Grid>
      {reportCardData.map((data, index) => (
        <Grid key={index} size={{ xs: 12, sm: 6, lg: 3 }}>
          <ReportCard {...data} />
        </Grid>
      ))}
      <Grid size={{ xs: 12, md: 7 }}>
        <LeaveOverview />
      </Grid>
      <Grid size={{ xs: 12, md: 5 }}>
        <LeaveDistribution />
      </Grid>

      {/* Overtime Insights Section */}
      <Grid size={12} sx={{ mt: 2 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>Overtime Insights</Typography>
          {/* Optional drop down can go here */}
        </Stack>
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <OvertimeTrendCard />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <FulfillmentCard />
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <TopContributorsTable />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <PendingVsApprovedTable />
      </Grid>
    </Grid>
  );
}
