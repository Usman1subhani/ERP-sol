import React from 'react';
import { Grid, Typography, Box, Button, Breadcrumbs, Link as MuiLink } from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import Notifications from '../../components/Settings/System&General/Notifications';
import AppEvents from '../../components/Settings/System&General/AppEvents';
import Platforms from '../../components/Settings/System&General/Platforms';
import PrivacyDocuments from '../../components/Settings/System&General/PrivacyDocuments';

const Settings = () => {
    return (
        <Box sx={{ p: 0 }}>
            {/* Header Section */}
            {/* <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
                <Box>
                    <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} aria-label="breadcrumb" sx={{ mb: 1 }}>
                        <MuiLink underline="hover" color="inherit" href="/">
                            Administration
                        </MuiLink>
                        <Typography color="text.primary">General & System Settings</Typography>
                    </Breadcrumbs>
                    <Typography variant="h3" fontWeight="bold" sx={{ mb: 1 }}>
                        General & System Settings
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Configure global behaviors, notification triggers, and document versioning.
                    </Typography>
                </Box>
                <Button variant="outlined" sx={{ textTransform: 'none', color: 'text.primary', borderColor: 'divider' }}>
                    View History
                </Button>
            </Box> */}

            {/* Grid Layout */}
            <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 6 }}>
                    <Notifications />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                    <AppEvents />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                    <Platforms />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                    <PrivacyDocuments />
                </Grid>
            </Grid>

            {/* Footer Status */}
            <Box sx={{ mt: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#4CAF50' }} />
                    <Typography variant="caption" color="text.secondary">System Status: All configuration modules operational</Typography>
                </Box>
                <Typography variant="caption" color="text.secondary">Last synchronized: Oct 26, 2023 - 14:32:01 UTC</Typography>
            </Box>
        </Box>
    );
};

export default Settings;
