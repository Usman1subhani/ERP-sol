import React from 'react';
import {
    Box,
    Typography,
    Stack,
    Grid,
    Button
} from '@mui/material';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import PrintIcon from '@mui/icons-material/Print';

// Project imports
import MiStats from 'components/Htst-Operation/Mi-Reports/MiStats';
import MiTable from 'components/Htst-Operation/Mi-Reports/MiTable';
import MiSidebar from 'components/Htst-Operation/Mi-Reports/MiSidebar';
import { MI_STATS, MI_DATA, MI_ALERTS } from 'components/Htst-Operation/Mi-Reports/data/miReportData';

const MiReports = () => {
    return (
        <Box>
            {/* Header Section */}
            {/* <Box sx={{ mb: 3 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box>
                        <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5 }}>Document Status Report</Typography>
                        <Typography variant="body2" color="textSecondary" sx={{ fontWeight: 600 }}>
                            Monitor compliance status for Drivers, Vehicles, and Passenger Assistants. View expiration alerts and generate management information reports.
                        </Typography>
                    </Box>

                    <Stack direction="row" spacing={2}>
                        <Button
                            variant="outlined"
                            startIcon={<FileDownloadIcon />}
                            sx={{
                                textTransform: 'none',
                                fontWeight: 700,
                                borderRadius: 2,
                                borderColor: 'divider',
                                color: 'text.primary',
                                '&:hover': { borderColor: 'primary.main', bgcolor: 'transparent' }
                            }}
                        >
                            Export Excel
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
                            Print Report
                        </Button>
                    </Stack>
                </Stack>
            </Box> */}

            {/* Stats Cards Row */}
            <MiStats stats={MI_STATS} />

            {/* Main Content Grid */}
            <Grid container spacing={3}>
                {/* Table Section (8 col) */}
                <Grid size={{ xs: 12, md: 8 }}>
                    <MiTable data={MI_DATA} />
                </Grid>

                {/* Sidebar Section (4 col) */}
                <Grid size={{ xs: 12, md: 4 }}>
                    <MiSidebar alerts={MI_ALERTS} />
                </Grid>
            </Grid>
        </Box>
    );
};

export default MiReports;
