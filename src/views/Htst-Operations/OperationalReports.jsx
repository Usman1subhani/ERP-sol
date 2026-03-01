import React from 'react';
import {
    Box,
    Typography,
    Stack,
    Grid,
    Button
} from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import PrintIcon from '@mui/icons-material/Print';

// Project imports
import OperationalStats from 'components/Htst-Operation/Operational-Report/OperationalStats';
import PerformanceTrendsChart from 'components/Htst-Operation/Operational-Report/PerformanceTrendsChart';
import IncidentTypesChart from 'components/Htst-Operation/Operational-Report/IncidentTypesChart';
import OperationalMap from 'components/Htst-Operation/Operational-Report/OperationalMap';
import RecentRidesTable from 'components/Htst-Operation/Operational-Report/RecentRidesTable';
import { OPERATIONAL_STATS, PERFORMANCE_TRENDS, INCIDENT_TYPES, RECENT_RIDES } from 'components/Htst-Operation/Operational-Report/data/operationalReportData';

const OperationalReports = () => {
    return (
        <Box>
            {/* Header Section */}
            {/* <Box sx={{ mb: 3 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box>
                        <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5 }}>Operational Reports</Typography>
                        <Typography variant="body2" color="textSecondary" sx={{ fontWeight: 600 }}>
                            Get real-time analysis of fleet performance, delays, and operational tracking.
                        </Typography>
                    </Box>

                    <Stack direction="row" spacing={2}>
                        <Button
                            variant="outlined"
                            startIcon={<CalendarTodayIcon />}
                            sx={{
                                textTransform: 'none',
                                fontWeight: 700,
                                borderRadius: 2,
                                borderColor: 'divider',
                                color: 'text.primary',
                                '&:hover': { borderColor: 'primary.main', bgcolor: 'transparent' }
                            }}
                        >
                            Schedule
                        </Button>
                        <Button
                            variant="contained"
                            startIcon={<PrintIcon />}
                            sx={{
                                bgcolor: 'primary.main',
                                color: 'white',
                                textTransform: 'none',
                                fontWeight: 700,
                                borderRadius: 2,
                                '&:hover': { bgcolor: 'primary.dark' }
                            }}
                        >
                            Save
                        </Button>
                    </Stack>
                </Stack>
            </Box> */}

            {/* Stats Cards Row */}
            <OperationalStats stats={OPERATIONAL_STATS} />

            {/* Charts Row */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, md: 8 }}>
                    <PerformanceTrendsChart data={PERFORMANCE_TRENDS} />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <IncidentTypesChart data={INCIDENT_TYPES} />
                </Grid>
            </Grid>

            {/* Map Section */}
            <Box sx={{ mb: 3 }}>
                <OperationalMap />
            </Box>

            {/* Recent Rides Table */}
            <RecentRidesTable data={RECENT_RIDES} />
        </Box>
    );
};

export default OperationalReports;
