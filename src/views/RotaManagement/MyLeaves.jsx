
import React, { useState } from 'react';
import { Container, Grid, Box } from '@mui/material';
import LeaveDashboard from '../../components/rota-management/my-leaves/LeaveDashboard';
import LeaveRequestForm from '../../components/rota-management/my-leaves/LeaveRequestForm';
import MyLeaveTable from '../../components/rota-management/my-leaves/MyLeaveTable';
import { myLeaveStats, myLeaveRequests } from '../../components/rota-management/my-leaves/data';

const MyLeaves = () => {
    const [requests, setRequests] = useState(myLeaveRequests);

    const handleAddLeave = (newLeave) => {
        // Create new ID based on last item
        const newId = requests.length > 0 ? Math.max(...requests.map(r => r.id)) + 1 : 1;
        const leaveWithId = { ...newLeave, id: newId, status: 'Pending' };
        setRequests([leaveWithId, ...requests]);
    };

    return (
        <Container >
            {/* Header / Title could go here if needed, but Dashboard has it inside or we move it out */}
            {/* <Grid size={{ xs: 12, md: 12 }}> */}
            <LeaveDashboard />
            {/* </Grid> */}

            <Grid container spacing={3}>
                {/* Left: New Leave Request Form */}
                <Grid size={{ xs: 12, md: 4 }}>
                    <LeaveRequestForm onSubmit={handleAddLeave} />
                </Grid>

                {/* Right: Recent History Table */}
                <Grid size={{ xs: 12, md: 8 }}>
                    <MyLeaveTable requests={requests} />
                </Grid>
            </Grid>
        </Container>
    );
};

export default MyLeaves;