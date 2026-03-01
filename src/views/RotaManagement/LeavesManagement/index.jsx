import React, { useState, useMemo } from 'react';
import { Container, Grid, Paper, Box } from '@mui/material';
import LeaveStats from 'components/rota-management/leaves-management/LeaveStats'; // Adjusted path
import LeaveFilters from 'components/rota-management/leaves-management/LeaveFilters'; // Adjusted path
import LeaveTable from 'components/rota-management/leaves-management/LeaveTable'; // Adjusted path
import { leaveData as initialLeaveData } from './data/leaves-data'; // New data path
import EMPLOYEES from 'data/employees'; // Adjusted path assumes data/employees is reachable from src root if absolute setup, or relative adjustment needed.



const LeavesManagement = () => {
    // 1. Enrich Initial Data with Employee Info
    const enrichedInitialData = initialLeaveData.map(leave => {
        // Find employee by name or ID (assuming logic, data.js has 'employeeName', employees.js has 'name')
        // Ideally we match by ID, but mock data might rely on name.
        const employee = EMPLOYEES.find(e => e.name === leave.employeeName) || {};
        return {
            ...leave,
            avatar: employee.img || '',
            role: employee.role || 'Employee',
            email: employee.email || ''
        };
    });

    const [leaves, setLeaves] = useState(enrichedInitialData);

    // 2. Calculate Stats Dynamically
    const stats = useMemo(() => {
        const pending = leaves.filter(l => l.status === 'pending').length;
        const approved = leaves.filter(l => l.status === 'approved').length;
        const rejected = leaves.filter(l => l.status === 'denied').length;
        const onLeave = leaves.filter(l => l.status === 'approved').length; // Reusing approved for 'On Leave' as per previous discussion proxy, or logic based on dates.

        return {
            pending,
            approved,
            onLeave,
            rejected
        };
    }, [leaves]);

    // 3. Handlers
    const handleUpdateStatus = (id, newStatus) => {
        setLeaves(prev => prev.map(leave =>
            leave.id === id ? { ...leave, status: newStatus } : leave
        ));
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this content?')) {
            setLeaves(prev => prev.filter(leave => leave.id !== id));
        }
    };

    return (
        <Container  >
            {/* Header */}
            {/* <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center',}}>
                <Box className="flex gap-2"> */}
                    {/* Notification Bell or actions could go here */}
                    {/* <Button variant="contained" ... >+ New Request</Button> */}
                {/* </Box>
            </Box> */}

            {/* Stats Cards */}
            <Grid container  sx={{ mb: 4 }}>
                <LeaveStats stats={stats} />
            </Grid>

            {/* Filters & Table Card */}
            <Paper
                elevation={0}
                sx={{
                    borderRadius: 3,
                    border: '1px solid',
                    borderColor: 'divider',
                    overflow: 'hidden'
                }}
            >
                {/* Filters Section */}
                <Box sx={{ p: 3, borderBottom: '1px solid', borderColor: 'divider' }}>
                    <LeaveFilters />
                </Box>

                {/* Table Section */}
                <Box sx={{ p: 0 }}>
                    <LeaveTable
                        data={leaves}
                        onUpdateStatus={handleUpdateStatus}
                        onDelete={handleDelete}
                    />
                </Box>
            </Paper>
        </Container>
    );
};

export default LeavesManagement;
