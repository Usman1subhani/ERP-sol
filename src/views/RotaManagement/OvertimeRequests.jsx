
import React, { useState, useMemo } from 'react';
import { Container, Box, Typography, Paper } from '@mui/material';
import OvertimeStats from '../../components/rota-management/overtime-requests/OvertimeStats';
import OvertimeFilters from '../../components/rota-management/overtime-requests/OvertimeFilters';
import OvertimeTable from '../../components/rota-management/overtime-requests/OvertimeTable';
import { getHydratedOvertimeRequests } from '../../components/rota-management/overtime-requests/data';

const OvertimeRequests = () => {
    // State for request data (initialized from dummy data helper)
    const [requests, setRequests] = useState(getHydratedOvertimeRequests());

    // Filter States
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [roleFilter, setRoleFilter] = useState('all');
    const [dateRange, setDateRange] = useState(null);

    // Derived / Filtered Data
    const filteredRequests = useMemo(() => {
        return requests.filter(req => {
            // Search Query (Supervisor/Employee Name or Reason)
            const searchLower = searchQuery.toLowerCase();
            const matchesSearch =
                req.supervisor?.name.toLowerCase().includes(searchLower) ||
                req.reason.toLowerCase().includes(searchLower);

            // Status Filter
            const matchesStatus = statusFilter === 'all' || req.status === statusFilter;

            // Role Filter
            const matchesRole = roleFilter === 'all' || req.supervisor?.role === roleFilter;

            return matchesSearch && matchesStatus && matchesRole;
        });
    }, [requests, searchQuery, statusFilter, roleFilter]);

    // Calculate Stats (Dynamically based on requests or statically? Usually stats reflect *all* or *current month* requests regardless of volatile filters like search, but we can make them dynamic if requested. Prompt implies they match "Total hour in *this month*". 
    // I will calculate stats based on ALL requests for "This Month" (Assuming dummy data is 'this month' for simplicity or filtering by date)
    const stats = useMemo(() => {
        // Filter for "This Month" - Assuming all dummy data is relevant for now or checking date string
        const currentMonthRequests = requests;

        const totalHours = currentMonthRequests.reduce((acc, curr) => acc + curr.duration, 0);
        const totalCount = currentMonthRequests.length;

        const pendingReqs = currentMonthRequests.filter(r => r.status === 'pending');
        const pendingHours = pendingReqs.reduce((acc, curr) => acc + curr.duration, 0);

        const rejectedReqs = currentMonthRequests.filter(r => r.status === 'denied');
        const rejectedHours = rejectedReqs.reduce((acc, curr) => acc + curr.duration, 0);

        return {
            totalHours,
            totalCount,
            pendingHours,
            pendingCount: pendingReqs.length,
            rejectedHours,
            rejectedCount: rejectedReqs.length
        };
    }, [requests]);

    // Logic handles status updates directly.
    const handleApprove = (id) => {
        setRequests(prev => prev.map(req =>
            req.id === id ? { ...req, status: 'approved' } : req
        ));
    };

    const handleDeny = (id) => {
        setRequests(prev => prev.map(req =>
            // If already approved, deny it (Cancel Approval -> Denied as per user request earlier).
            // If already denied, well, it stays denied or we can just set it.
            req.id === id ? { ...req, status: 'denied' } : req
        ));
    };

    return (
        <Container  >
            {/* Header */}
            {/* <Box sx={{ mb: 4 }}>
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                    Overtime Requests
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    Manage overtime requests from your team
                </Typography>
            </Box> */}

            {/* Stats */}
            <Box sx={{ mb: 4 }}>
                <OvertimeStats stats={stats} />
            </Box>

            {/* Filters (Outside Table Card) */}
            <Box sx={{ mb: 3 }}>
                <OvertimeFilters
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    statusFilter={statusFilter}
                    onStatusChange={setStatusFilter}
                    roleFilter={roleFilter}
                    onRoleChange={setRoleFilter}
                    dateRange={dateRange}
                    onDateRangeChange={setDateRange}
                    onNewRequest={() => console.log("New Request Triggered")}
                />
            </Box>

            {/* Content Card (Table Only) */}
            <Paper
                elevation={0}
                sx={{
                    borderRadius: 2,
                    border: '1px solid',
                    borderColor: 'divider',
                    overflow: 'hidden'
                }}
            >
                {/* Table */}
                <Box>
                    <OvertimeTable
                        data={filteredRequests}
                        onApprove={handleApprove}
                        onDeny={handleDeny}
                    />
                </Box>
            </Paper>
        </Container>
    );
};

export default OvertimeRequests;
