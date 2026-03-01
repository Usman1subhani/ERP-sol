import React, { useState, useMemo } from 'react';
import { useTheme } from '@mui/material/styles';
import {
    Grid,
    Typography,
    Box,
    Stack,
    Button,
    Breadcrumbs,
    Link as MuiLink
} from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import FileUploadOutlinedIcon from '@mui/icons-material/FileUploadOutlined';
import FlashOnIcon from '@mui/icons-material/FlashOn';

// project imports
import SalaryStats from 'components/Finance&Salary/salary-management/SalaryStats';
import SalaryFilterBar from 'components/Finance&Salary/salary-management/SalaryFilterBar';
import SalaryTable from 'components/Finance&Salary/salary-management/SalaryTable';
import { SALARY_DATA } from 'components/Finance&Salary/salary-management/salaryData';
import { GRID_SPACING } from 'config';

const SalaryManagement = () => {
    const theme = useTheme();

    // State for filters
    const [searchQuery, setSearchQuery] = useState('');
    const [department, setDepartment] = useState('All');
    const [status, setStatus] = useState('All');
    const [salaryType, setSalaryType] = useState('All');

    // Filtering logic
    const filteredData = useMemo(() => {
        return SALARY_DATA.filter((item) => {
            const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.role.toLowerCase().includes(searchQuery.toLowerCase());

            const matchesDept = department === 'All' || item.department === department;
            const matchesStatus = status === 'All' || item.status === status;
            const matchesType = salaryType === 'All' || item.salaryType === salaryType;

            return matchesSearch && matchesDept && matchesStatus && matchesType;
        });
    }, [searchQuery, department, status, salaryType]);

    return (
        <Box sx={{ p: 1 }}>
            {/* Breadcrumbs */}
            {/* <Breadcrumbs
                separator={<NavigateNextIcon fontSize="small" />}
                aria-label="breadcrumb"
                sx={{ mb: 2 }}
            >
                <MuiLink underline="hover" color="inherit" href="#">Home</MuiLink>
                <MuiLink underline="hover" color="inherit" href="#">Finance</MuiLink>
                <Typography color="text.primary">Salary Management</Typography>
            </Breadcrumbs> */}

            {/* Header Section */}
            {/* <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 4 }}>
                <Box>
                    <Typography variant="h2" sx={{ fontWeight: 800, mb: 1 }}>Salary Management</Typography>
                    <Typography variant="subtitle1" color="textSecondary" sx={{ fontWeight: 500 }}>
                        Manage employee compensation structures, payroll rules, benefits, and process monthly updates.
                    </Typography>
                </Box>
                <Stack direction="row" spacing={2}>
                    <Button
                        variant="outlined"
                        startIcon={<SettingsOutlinedIcon />}
                        sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600, color: 'text.primary', borderColor: 'divider' }}
                    >
                        Global Rules
                    </Button>
                    <Button
                        variant="outlined"
                        startIcon={<FileUploadOutlinedIcon />}
                        sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600, color: 'text.primary', borderColor: 'divider' }}
                    >
                        Export
                    </Button>
                    <Button
                        variant="contained"
                        startIcon={<FlashOnIcon />}
                        sx={{
                            borderRadius: 2,
                            textTransform: 'none',
                            fontWeight: 700,
                            px: 3,
                            boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)'
                        }}
                    >
                        Process Payroll
                    </Button>
                </Stack>
            </Stack> */}

            {/* Content Section */}
            <SalaryStats />
            <SalaryFilterBar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                department={department}
                onDepartmentChange={setDepartment}
                status={status}
                onStatusChange={setStatus}
                salaryType={salaryType}
                onSalaryTypeChange={setSalaryType}
            />
            <SalaryTable data={filteredData} />
        </Box>
    );
};

export default SalaryManagement;
