import React from 'react';
import { Box, Typography, Button, Stack, Breadcrumbs, Link as MuiLink, Grid } from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import AddIcon from '@mui/icons-material/Add';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

import DeptStatsCards from '../../components/Settings/HR-dep-config/DeptStatsCards';
import DepartmentCard from '../../components/Settings/HR-dep-config/DepartmentCard';
import NewDepartmentCard from '../../components/Settings/HR-dep-config/NewDepartmentCard';
import FilterBar from '../../components/Settings/HR-dep-config/FilterBar';

import { departmentsData } from '../../components/Settings/HR-dep-config/data';

const DepartmentConfig = () => {
    return (
        <Box sx={{ minHeight: '100vh', p: 3, m: -3 }}>
            {/* Header */}
            {/* <Stack direction="row" justifyContent="space-between" alignItems="center" mb={4}>
                <Box>
                    <Typography variant="h4" fontWeight="bold" color="textPrimary" mb={1}>
                        HR Departments Configuration
                    </Typography>
                    <Breadcrumbs separator={<NavigateNextIcon fontSize="small" sx={{ color: '#546E7A' }} />} aria-label="breadcrumb">
                        <MuiLink underline="none" color="#546E7A" href="/">
                            ERP Admin
                        </MuiLink>
                        <Typography color="#B0BEC5">Super Administrator</Typography>
                    </Breadcrumbs>
                </Box>
                <Stack direction="row" spacing={2} alignItems="center">
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        sx={{
                            bgcolor: '#00838F',
                            color: 'white',
                            textTransform: 'none',
                            px: 3,
                            py: 1,
                            '&:hover': { bgcolor: '#0097A7' }
                        }}
                    >
                        Create Department
                    </Button> */}
            {/* <Box sx={{ width: 1, height: 32, bgcolor: 'divider' }} /> Separator */}
            {/* <Box sx={{ bgcolor: 'action.hover', p: 1, borderRadius: 1.5, color: 'text.secondary' }}>
                        <NotificationsIcon />
                    </Box>
                    <Box sx={{ bgcolor: 'action.hover', p: 1, borderRadius: 1.5, color: 'text.secondary' }}>
                        <AccountCircleIcon />
                    </Box> */}
            {/* </Stack>
            </Stack> */}

            {/* Stats Cards */}
            <DeptStatsCards />

            {/* Filter Bar */}
            <FilterBar />

            {/* Departments Grid */}
            <Grid container spacing={3}>
                {departmentsData.map((dept) => (
                    <Grid size={{ xs: 12, md: 6, lg: 4 }} key={dept.id}>
                        <DepartmentCard data={dept} />
                    </Grid>
                ))}

                {/* New Department Ghost Card */}
                <Grid size={{ xs: 12, md: 6, lg: 4 }}>
                    <NewDepartmentCard />
                </Grid>
            </Grid>

            {/* Footer Pagination (Implied) */}
            <Stack direction="row" justifyContent="space-between" alignItems="center" mt={4}>
                <Typography variant="caption" color="#546E7A">Showing 5 of 12 departments</Typography>
                <Stack direction="row" spacing={1}>
                    <Button variant="outlined" sx={{ color: 'text.primary', borderColor: 'divider', textTransform: 'none' }}>Previous</Button>
                    <Button variant="outlined" sx={{ color: 'white', borderColor: 'common.black', textTransform: 'none', bgcolor: 'common.black' }}>Next</Button>
                </Stack>
            </Stack>
        </Box>
    );
};

export default DepartmentConfig;
