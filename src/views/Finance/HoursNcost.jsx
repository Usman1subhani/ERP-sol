import React, { useState } from 'react';
import {
    Grid,
    Typography,
    Box,
    Stack,
    Breadcrumbs,
    Link as MuiLink,
    Button,
    Select,
    MenuItem,
    OutlinedInput,
    InputAdornment
} from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import DownloadIcon from '@mui/icons-material/Download';
import SyncIcon from '@mui/icons-material/Sync';

// project imports
import HoursCostStats from 'components/Finance&Salary/hours-&-cost/HoursCostStats';
import CostByDepartmentChart from 'components/Finance&Salary/hours-&-cost/CostByDepartmentChart';
import CostByProject from 'components/Finance&Salary/hours-&-cost/CostByProject';
import EmployeeCostTable from 'components/Finance&Salary/hours-&-cost/EmployeeCostTable';
import ProjectSummary from 'components/Finance&Salary/hours-&-cost/ProjectSummary';
import { SALARY_DATA } from 'components/Finance&Salary/salary-management/salaryData';
import { GRID_SPACING } from 'config';

const HoursNcost = () => {
    const [dateRange, setDateRange] = useState('This Month');
    const [department, setDepartment] = useState('All Depts');
    const [project, setProject] = useState('All Projects');

    return (
        <Box sx={{ p: 1 }}>
            {/* Breadcrumbs */}
            {/* <Breadcrumbs
                separator={<NavigateNextIcon fontSize="small" />}
                sx={{ mb: 2 }}
            >
                <MuiLink underline="hover" color="inherit" href="#">Home</MuiLink>
                <MuiLink underline="hover" color="inherit" href="#">Finance</MuiLink>
                <Typography color="text.primary">Hours & Cost Management</Typography>
            </Breadcrumbs>

            Header Section
            <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 4 }}>
                <Box>
                    <Typography variant="h2" sx={{ fontWeight: 800, mb: 1 }}>Hours & Cost Management</Typography>
                    <Stack direction="row" spacing={1} alignItems="center">
                        <SyncIcon sx={{ fontSize: 16, color: '#10b981' }} />
                        <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600 }}>
                            Auto-synced with Attendance, Rota, and Leaves modules.
                        </Typography>
                        <Typography variant="caption" color="textSecondary" sx={{ ml: 2 }}>
                            (Last update: 2 mins ago)
                        </Typography>
                    </Stack>
                </Box>
                <Stack spacing={2}>
                    <Stack direction="row" spacing={1.5}>
                        <Box>
                            <Typography variant="caption" sx={{ fontWeight: 700, mb: 0.5, display: 'block', color: 'text.secondary' }}>DATE RANGE</Typography>
                            <Select
                                value={dateRange}
                                onChange={(e) => setDateRange(e.target.value)}
                                size="small"
                                sx={{ minWidth: 160, bgcolor: 'white', borderRadius: 2 }}
                                startAdornment={<CalendarMonthIcon sx={{ mr: 1, fontSize: 18, color: 'text.secondary' }} />}
                            >
                                <MenuItem value="This Month">This Month</MenuItem>
                                <MenuItem value="Last Month">Last Month</MenuItem>
                            </Select>
                        </Box>
                        <Box>
                            <Typography variant="caption" sx={{ fontWeight: 700, mb: 0.5, display: 'block', color: 'text.secondary' }}>DEPARTMENT</Typography>
                            <Select
                                value={department}
                                onChange={(e) => setDepartment(e.target.value)}
                                size="small"
                                sx={{ minWidth: 160, bgcolor: 'white', borderRadius: 2 }}
                                startAdornment={<FilterAltIcon sx={{ mr: 1, fontSize: 18, color: 'text.secondary' }} />}
                            >
                                <MenuItem value="All Depts">All Depts</MenuItem>
                                <MenuItem value="Engineering">Engineering</MenuItem>
                            </Select>
                        </Box>
                    </Stack>
                    <Stack direction="row" spacing={1.5}>
                        <Box>
                            <Typography variant="caption" sx={{ fontWeight: 700, mb: 0.5, display: 'block', color: 'text.secondary' }}>PROJECT</Typography>
                            <Select
                                value={project}
                                onChange={(e) => setProject(e.target.value)}
                                size="small"
                                sx={{ minWidth: 160, bgcolor: 'white', borderRadius: 2 }}
                            >
                                <MenuItem value="All Projects">All Projects</MenuItem>
                                <MenuItem value="Alpha Redesign">Alpha Redesign</MenuItem>
                            </Select>
                        </Box>
                        <Box sx={{ alignSelf: 'flex-end' }}>
                            <Button
                                variant="contained"
                                startIcon={<DownloadIcon />}
                                sx={{ borderRadius: 2, bgcolor: theme => theme.palette.primary.main, textTransform: 'none', fontWeight: 700, px: 3 }}
                            >
                                Export
                            </Button>
                        </Box>
                    </Stack>
                </Stack>
            </Stack> */}

            {/* Content Section */}
            <HoursCostStats />

            <Grid container spacing={GRID_SPACING}>
                {/* Row 2: Charts */}
                <Grid size={{ xs: 12, md: 7 }}>
                    <CostByDepartmentChart />
                </Grid>
                <Grid size={{ xs: 12, md: 5 }}>
                    <CostByProject />
                </Grid>

                {/* Row 3: Tables */}
                <Grid size={{ xs: 12, md: 8 }}>
                    <EmployeeCostTable data={SALARY_DATA} />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <ProjectSummary />
                </Grid>
            </Grid>
        </Box>
    );
};

export default HoursNcost;
