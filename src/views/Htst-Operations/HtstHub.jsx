import React, { useState } from 'react';
import {
    Box,
    Typography,
    Stack,
    Grid,
    Button,
    TextField,
    InputAdornment
} from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import SearchIcon from '@mui/icons-material/Search';
import FileDownloadIcon from '@mui/icons-material/FileDownload';

// Project imports
import HubStats from 'components/Htst-Operation/Htst-Hub/HubStats';
import HubTable from 'components/Htst-Operation/Htst-Hub/HubTable';
import HubSidebar from 'components/Htst-Operation/Htst-Hub/HubSidebar';
import { HUB_STATS, HUB_ROUTES, LIVE_ALERTS, STANDBY_DRIVERS } from 'components/Htst-Operation/Htst-Hub/data/htstHubData';

const HtstHub = () => {
    const [selectedRoute, setSelectedRoute] = useState(null);

    const handleSelectRoute = (route) => {
        setSelectedRoute(route);
    };

    return (
        <Box>
            {/* Header Section */}
            {/* <Box sx={{ mb: 4 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                    <Box>
                        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                            <Typography variant="h2" sx={{ fontWeight: 800 }}>HTST COMMAND CENTER</Typography>
                            <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#10b981' }} />
                        </Stack>
                        <Typography variant="body2" color="textSecondary" sx={{ fontWeight: 600 }}>
                            Daily Operations Management • <Box component="span" sx={{ color: '#10b981', fontWeight: 700 }}>Live Feed Active</Box>
                        </Typography>
                    </Box>

                    <Stack direction="row" spacing={2} alignItems="center">
                        <TextField
                            size="small"
                            placeholder="Today, Oct 24"
                            InputProps={{
                                startAdornment: <InputAdornment position="start"><CalendarTodayIcon sx={{ fontSize: '1.2rem', color: 'text.disabled' }} /></InputAdornment>,
                                sx: { bgcolor: 'white', borderRadius: 2, '& fieldset': { borderColor: 'divider' } }
                            }}
                            sx={{ width: 180 }}
                        />
                        <TextField
                            size="small"
                            placeholder="Search route, driver, school..."
                            InputProps={{
                                startAdornment: <InputAdornment position="start"><SearchIcon sx={{ fontSize: '1.2rem', color: 'text.disabled' }} /></InputAdornment>,
                                sx: { bgcolor: 'white', borderRadius: 2, '& fieldset': { borderColor: 'divider' } }
                            }}
                            sx={{ width: 280 }}
                        />
                        <Button
                            variant="contained"
                            startIcon={<FileDownloadIcon />}
                            sx={{
                                bgcolor: '#0f172a',
                                color: 'white',
                                textTransform: 'none',
                                fontWeight: 700,
                                px: 3,
                                py: 1,
                                borderRadius: 2,
                                '&:hover': { bgcolor: '#1e293b' }
                            }}
                        >
                            Export Manifest
                        </Button>
                    </Stack>
                </Stack>
            </Box> */}

            {/* Stats Cards Row */}
            <HubStats stats={HUB_STATS} />

            {/* Main Content Grid */}
            <Grid container spacing={3}>
                {/* Center Table Section (8 col) */}
                <Grid size={{ xs: 12, md: 8 }}>
                    <HubTable
                        data={HUB_ROUTES}
                        onSelectRoute={handleSelectRoute}
                        selectedRouteId={selectedRoute?.id}
                    />
                </Grid>

                {/* Right Sidebar Section (4 col) */}
                <Grid size={{ xs: 12, md: 4 }}>
                    <HubSidebar
                        alerts={LIVE_ALERTS}
                        standbyDrivers={STANDBY_DRIVERS}
                        selectedMapUrl={selectedRoute?.mapUrl}
                    />
                </Grid>
            </Grid>
        </Box>
    );
};

export default HtstHub;
