import React from 'react';
import { Box, Typography, Grid, Paper, Avatar } from '@mui/material';
import AssignmentIndOutlinedIcon from '@mui/icons-material/AssignmentIndOutlined';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import HandshakeOutlinedIcon from '@mui/icons-material/HandshakeOutlined';

const PipelineCard = ({ title, count, icon: Icon }) => (
    <Paper elevation={0} sx={{ p: 2, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
        <Grid container justifyContent="space-between" alignItems="flex-start">
            <Grid item>
                <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary', textTransform: 'uppercase' }}>
                    {title}
                </Typography>
            </Grid>
            <Grid item>
                <Icon sx={{ color: 'grey.400', fontSize: 20 }} />
            </Grid>
        </Grid>
        <Typography variant="h3" sx={{ mt: 2, fontWeight: 600 }}>
            {count}
        </Typography>
        <Box sx={{ width: 40, height: 4, bgcolor: 'primary.main', mt: 2, borderRadius: 1 }} />
    </Paper>
);

const HiringPipeline = () => {
    return (
        <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <PipelineCard title="Applied" count="45" icon={AssignmentIndOutlinedIcon} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <PipelineCard title="Interview" count="12" icon={PeopleAltOutlinedIcon} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <PipelineCard title="Offer" count="4" icon={CheckCircleOutlinedIcon} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <PipelineCard title="Hired" count="2" icon={HandshakeOutlinedIcon} />
            </Grid>
        </Grid>
    );
};

export default HiringPipeline;
