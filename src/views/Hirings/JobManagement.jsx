import React, { useState, useMemo } from 'react';
import { useTheme } from '@mui/material/styles';
import {
    Typography,
    Box,
    Stack,
    Button
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

// project imports
import JobStats from 'components/Hirings/jobs-management/JobStats';
import JobFilterBar from 'components/Hirings/jobs-management/JobFilterBar';
import JobTable from 'components/Hirings/jobs-management/JobTable';
import JobDetailsDrawer from 'components/Hirings/jobs-management/JobDetailsDrawer';
import { JOBS_DATA } from 'components/Hirings/jobs-management/data/jobData';

const JobManagement = () => {
    const theme = useTheme();

    // State for filters
    const [searchQuery, setSearchQuery] = useState('');
    const [department, setDepartment] = useState('All');
    const [status, setStatus] = useState('All');

    // Drawer state
    const [selectedJob, setSelectedJob] = useState(null);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    const handleRowClick = (job) => {
        setSelectedJob(job);
        setIsDrawerOpen(true);
    };

    const handleCloseDrawer = () => {
        setIsDrawerOpen(false);
    };

    // Filtering logic
    const filteredData = useMemo(() => {
        return JOBS_DATA.filter((item) => {
            const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.hiringManager.name.toLowerCase().includes(searchQuery.toLowerCase());

            const matchesDept = department === 'All' || item.department === department;
            const matchesStatus = status === 'All' || item.status === status;

            return matchesSearch && matchesDept && matchesStatus;
        });
    }, [searchQuery, department, status]);

    return (
        <Box sx={{ p: 2 }}>
            {/* <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
                <Box>
                    <Typography variant="h2" sx={{ fontWeight: 800, mb: 1 }}>Job Management</Typography>
                    <Typography variant="subtitle1" color="textSecondary" sx={{ fontWeight: 500 }}>
                        Create, manage, and track job postings across all departments.
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    sx={{
                        borderRadius: 2,
                        textTransform: 'none',
                        fontWeight: 700,
                        px: 3,
                        boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)'
                    }}
                >
                    Create Job
                </Button>
            </Stack> */}

            {/* Content Section */}
            <JobStats />
            <JobFilterBar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                department={department}
                onDepartmentChange={setDepartment}
                status={status}
                onStatusChange={setStatus}
            />
            <JobTable data={filteredData} onRowClick={handleRowClick} />

            {/* Job Details Drawer */}
            <JobDetailsDrawer
                open={isDrawerOpen}
                onClose={handleCloseDrawer}
                job={selectedJob}
            />
        </Box>
    );
};

export default JobManagement;
