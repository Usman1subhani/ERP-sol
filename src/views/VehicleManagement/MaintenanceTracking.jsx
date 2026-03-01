import { useState, useMemo } from 'react';

// material-ui
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

// project imports
import ReportCard from 'components/cards/ReportCard';
import MaintenanceStats from 'components/vehicle-management/maintenance-tracking/MaintenanceStats';
import MaintenanceFilterBar from 'components/vehicle-management/maintenance-tracking/MaintenanceFilterBar';
import MaintenanceTable from 'components/vehicle-management/maintenance-tracking/MaintenanceTable';
import { GRID_SPACING } from 'config';

// data
import { maintenanceStats, MAINTENANCE_TASKS } from 'data/vehicles';

// icons
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import AddIcon from '@mui/icons-material/Add';

const MaintenanceTracking = () => {
    const theme = useTheme();
    const [activeTab, setActiveTab] = useState(0);
    const [searchQuery, setSearchQuery] = useState('');

    const filteredData = useMemo(() => {
        let data = MAINTENANCE_TASKS;

        // Filter by Tab
        if (activeTab === 1) data = data.filter(d => d.status === 'Scheduled');
        if (activeTab === 2) data = data.filter(d => d.status === 'In Shop' || d.status === 'Approval Needed');
        if (activeTab === 3) data = data.filter(d => d.status === 'Completed');

        // Filter by Search
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            data = data.filter(d =>
                d.vehicle.name.toLowerCase().includes(query) ||
                d.vehicle.id.toLowerCase().includes(query) ||
                d.vendor.name.toLowerCase().includes(query)
            );
        }

        return data;
    }, [activeTab, searchQuery]);

    return (
        <Box sx={{ p: 1 }}>
            {/* Header Section */}
            {/* <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 4 }}>
                <Box>
                    <Typography variant="h2" sx={{ fontWeight: 800, mb: 1 }}>Maintenance Tracking</Typography>
                    <Typography variant="subtitle1" color="textSecondary" sx={{ fontWeight: 500 }}>
                        Manage vehicle lifecycle, schedule inspections, and approve repair costs efficiently.
                    </Typography>
                </Box>
                <Stack direction="row" spacing={2}>
                    <Button
                        variant="outlined"
                        startIcon={<FileDownloadOutlinedIcon />}
                        sx={{ borderRadius: 2.5, px: 3, py: 1, textTransform: 'none', fontWeight: 700, borderColor: theme.palette.divider, color: theme.palette.text.primary }}
                    >
                        Export
                    </Button>
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        sx={{ borderRadius: 2.5, px: 3, py: 1, textTransform: 'none', fontWeight: 700, boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)' }}
                    >
                        New Request
                    </Button>
                </Stack>
            </Stack> */}

            <Grid container spacing={GRID_SPACING}>
                {/* Stats Cards */}
                {maintenanceStats.map((data, index) => (
                    <Grid key={index} size={{ xs: 12, sm: 6, md: 3 }}>
                        <ReportCard {...data} />
                    </Grid>
                ))}

                {/* Main Filter & Table Section */}
                <Grid size={{ xs: 12 }}>
                    <Box sx={{ bgcolor: theme.palette.common.white, borderRadius: 4, p: 3, border: '1px solid', borderColor: theme.palette.divider }}>
                        <MaintenanceFilterBar
                            activeTab={activeTab}
                            onTabChange={setActiveTab}
                            searchQuery={searchQuery}
                            onSearchChange={setSearchQuery}
                        />
                        <MaintenanceTable data={filteredData} />
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
};

export default MaintenanceTracking;
