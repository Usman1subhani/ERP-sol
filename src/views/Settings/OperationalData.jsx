import React from 'react';
import { Grid, Typography, Box, Button, Breadcrumbs, Link as MuiLink } from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import FilterListIcon from '@mui/icons-material/FilterList';
import AddIcon from '@mui/icons-material/Add';
import ContractorCompanies from '../../components/Settings/Business&Operational/ContractorCompanies';
import LotsManagement from '../../components/Settings/Business&Operational/LotsManagement';
import PassengerTypes from '../../components/Settings/Business&Operational/PassengerTypes';
import HolidayConfig from '../../components/Settings/Business&Operational/HolidayConfig';


const OperationalData = () => {
    return (
        <Box sx={{ p: 0, }}>
            {/* Header Section */}
            {/* <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
                <Box>
                    <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} aria-label="breadcrumb" sx={{ mb: 1 }}>
                        <MuiLink underline="hover" color="inherit" href="/">
                            ERP MODULE
                        </MuiLink>
                        <Typography color="text.secondary" fontSize="small">Last synced: 2 mins ago</Typography>
                    </Breadcrumbs>
                    <Typography variant="h3" fontWeight="bold" sx={{ mb: 1 }}>
                        Contractor & Operational Master Data
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Central management for high-level business entities and operational master records.
                    </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 2 }}>
                    <Button
                        variant="outlined"
                        startIcon={<FilterListIcon />}
                        sx={{ textTransform: 'none', color: 'text.primary', borderColor: 'divider' }}
                    >
                        Filters
                    </Button>
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        sx={{
                            textTransform: 'none',
                            bgcolor: '#2962FF', // Blue color similar to screenshot
                            '&:hover': { bgcolor: '#1565C0' }
                        }}
                    >
                        Add New Record
                    </Button>
                </Box>
            </Box> */}

            {/* Grid Layout */}
            <Grid container spacing={3}>
                {/* Top Row: Contractor Companies - Full Width */}
                <Grid size={{ xs: 12, md: 12 }}>
                    <ContractorCompanies />
                </Grid>

                {/* Bottom Row: 3 Columns */}
                <Grid size={{ xs: 12, md: 4 }}>
                    <LotsManagement />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <PassengerTypes />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <HolidayConfig />
                </Grid>
            </Grid>

            {/* Footer */}
            {/* <Box sx={{ mt: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="caption" color="text.secondary">© 2024 Nexus Enterprise Solutions  •  Privacy Policy  •  System Health</Typography>
                <Box sx={{ bgcolor: '#E8F5E9', color: '#2E7D32', px: 1, py: 0.5, borderRadius: 1, fontSize: '0.75rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    STABLE V2.4.1 <Box component="span" sx={{ color: '#9E9E9E', fontSize: 14 }}>ⓘ</Box>
                </Box>
            </Box> */}
        </Box>
    );
};

export default OperationalData;
