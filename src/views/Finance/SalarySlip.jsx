import React, { useState, useMemo } from 'react';
import { useTheme } from '@mui/material/styles';
import {
    Grid,
    Typography,
    Box,
    Stack,
    Breadcrumbs,
    Link as MuiLink,
    Paper
} from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

// project imports
import SalarySlipStats from 'components/Finance&Salary/salary-slip/SalarySlipStats';
import SalarySlipFilterBar from 'components/Finance&Salary/salary-slip/SalarySlipFilterBar';
import SalarySlipTable from 'components/Finance&Salary/salary-slip/SalarySlipTable';
import SalarySlipDetails from 'components/Finance&Salary/salary-slip/SalarySlipDetails';
import { SALARY_DATA } from 'components/Finance&Salary/salary-management/salaryData';
import { GRID_SPACING } from 'config';

const SalarySlip = () => {
    const theme = useTheme();

    // State
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [month, setMonth] = useState('October');
    const [year, setYear] = useState('2023');
    const [department, setDepartment] = useState('All');

    // Filter Logic
    const filteredData = useMemo(() => {
        return SALARY_DATA.filter((item) => {
            const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.id.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesDept = department === 'All' || item.department === department;
            return matchesSearch && matchesDept;
        });
    }, [searchQuery, department]);

    const handleSelectEmployee = (employee) => {
        setSelectedEmployee(employee === selectedEmployee ? null : employee);
    };

    return (
        <Box sx={{ p: 1 }}>
            {/* Breadcrumbs */}
            {/* <Breadcrumbs
                separator={<NavigateNextIcon fontSize="small" />}
                sx={{ mb: 2 }}
            >
                <MuiLink underline="hover" color="inherit" href="#">Home</MuiLink>
                <MuiLink underline="hover" color="inherit" href="#">Finance</MuiLink>
                <MuiLink underline="hover" color="inherit" href="#">Payroll</MuiLink>
                <Typography color="text.primary">Salary Slips</Typography>
            </Breadcrumbs> */}

            {/* Header Section */}
            {/* <Box sx={{ mb: 4 }}>
                <Typography variant="h2" sx={{ fontWeight: 800, mb: 1 }}>Salary Slips Management</Typography>
                <Typography variant="subtitle1" color="textSecondary" sx={{ fontWeight: 500 }}>
                    Manage, generate, and distribute employee payslips for the current fiscal year.
                </Typography>
            </Box> */}

            {/* Content Section */}
            <SalarySlipStats />

            <SalarySlipFilterBar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                month={month}
                onMonthChange={setMonth}
                year={year}
                onYearChange={setYear}
                department={department}
                onDepartmentChange={setDepartment}
            />

            <Grid container spacing={GRID_SPACING}>
                {/* Table Section */}
                {/* 
                    Per requirements: 
                    "number 1 that table will have 12 col space... 
                    but when we click on any item ... that table will take 8 col ... 
                    so the remaining space 4 col will be taken by that new section"
                */}
                <Grid size={{ xs: 12, md: selectedEmployee ? 8 : 12 }} sx={{ transition: 'all 0.3s ease' }}>
                    <Paper sx={{ width: '100%', mb: 2 }}>
                        <SalarySlipTable
                            data={filteredData}
                            onSelectEmployee={handleSelectEmployee}
                            selectedEmployeeId={selectedEmployee?.id}
                        />
                    </Paper>
                </Grid>

                {/* Slip Details Panel Section */}
                {selectedEmployee && (
                    <Grid size={{ xs: 12, md: 4 }} sx={{ animation: 'slideInRight 0.3s ease' }}>
                        <SalarySlipDetails
                            employee={selectedEmployee}
                            onClose={() => setSelectedEmployee(null)}
                        />
                    </Grid>
                )}
            </Grid>
        </Box>
    );
};

export default SalarySlip;
