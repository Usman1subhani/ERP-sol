
import React from 'react';
import { Container, Box, Typography, Grid } from '@mui/material';
import MyOvertimeStats from '../../components/rota-management/my-overtime/MyOvertimeStats';
import NewOvertimeRequestForm from '../../components/rota-management/my-overtime/NewOvertimeRequestForm';
import MyOvertimeTable from '../../components/rota-management/my-overtime/MyOvertimeTable';
import { myOvertimeRequests, getMyOvertimeStats } from '../../components/rota-management/my-overtime/data';

const MyOvertime = () => {
    // In a real app, stats would be calculated dynamically or fetched
    const stats = getMyOvertimeStats();

    return (
        <Container >
            {/* Stats */}
            <MyOvertimeStats stats={stats} />

            <Grid container spacing={3}>
                {/* Left: New Request Form */}
                <Grid size={{ xs: 12, md: 4 }}>
                    <NewOvertimeRequestForm />
                </Grid>

                {/* Right: History Table */}
                <Grid size={{ xs: 12, md: 8 }}>
                    <MyOvertimeTable requests={myOvertimeRequests} />
                </Grid>
            </Grid>
        </Container>
    );
};

export default MyOvertime;