
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

// icons
import DownloadIcon from '@mui/icons-material/Download';
import AddIcon from '@mui/icons-material/Add';
import NotificationsWrapper from 'components/HR & Administration/Recuitment_Schedule/AlertsAndActions'; // Using AlertsAndActions

// project imports
import ReportCard from 'components/cards/ReportCard';
import CalendarSection from 'components/HR & Administration/Recuitment_Schedule/CalendarSection';
import CandidatePipeline from 'components/HR & Administration/Recuitment_Schedule/CandidatePipeline';
import JobOpeningsTable from 'components/HR & Administration/Recuitment_Schedule/JobOpeningsTable';
import AlertsAndActions from 'components/HR & Administration/Recuitment_Schedule/AlertsAndActions';
import { GRID_SPACING } from 'config';

// data
import { recruitmentStats } from 'components/HR & Administration/Recuitment_Schedule/data';

const RecuitmentSchedule = () => {
    return (
        <Grid container spacing={GRID_SPACING}>
            {/* Header */}
            {/* <Grid item xs={12}>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                     
                    <Stack direction="row" spacing={2}>
                        <Button
                            variant="outlined"
                            startIcon={<DownloadIcon />}
                            sx={{ bgcolor: 'white' }}
                        >
                            Export Report
                        </Button>
                        <Button
                            variant="contained"
                            startIcon={<AddIcon />}
                        >
                            Create Job
                        </Button>
                    </Stack>
                </Stack>
            </Grid> */}

            {/* Stats Cards */}
            {recruitmentStats.map((data, index) => (
                <Grid key={index} size={{ xs: 12, sm: 6, lg: 4 }}>
                    <ReportCard {...data} />
                </Grid>
            ))}

            {/* Row 2: Calendar & Pipeline */}
            <Grid size={{ xs: 12, lg: 8 }}>
                <CalendarSection />
            </Grid>
            <Grid size={{ xs: 12, lg: 4 }}>
                <CandidatePipeline />
            </Grid>

            {/* Row 3: Jobs & Alerts */}
            <Grid size={{ xs: 12, lg: 8 }}>
                <JobOpeningsTable />
            </Grid> 

            <Grid size={{ xs: 12, lg: 4 }}>
                <AlertsAndActions />
            </Grid>
        </Grid>
    );
};

export default RecuitmentSchedule;
