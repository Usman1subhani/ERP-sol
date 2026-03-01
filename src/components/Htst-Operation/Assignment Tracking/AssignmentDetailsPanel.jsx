import React from 'react';
import {
    Box,
    Typography,
    Stack,
    IconButton,
    Paper,
    Divider,
    Grid,
    Button
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
// import FullscreenIcon from '@mui/icons-material/Fullscreen';
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined';
import LaunchIcon from '@mui/icons-material/Launch';

const AssignmentDetailsPanel = ({ assignment, onClose }) => {
    if (!assignment) return null;

    return (
        <Paper
            sx={{
                height: '100%',
                borderRadius: 3,
                border: '1px solid',
                borderColor: 'divider',
                boxShadow: 'none',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column'
            }}
        >
            {/* Header */}
            <Box sx={{ p: 2, bgcolor: '#fcfcfd', borderBottom: '1px solid', borderColor: 'divider' }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box>
                        <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', textTransform: 'uppercase' }}>
                            Assignment Details
                        </Typography>
                        <Typography variant="h5" sx={{ fontWeight: 800, mt: 0.5 }}>
                            {assignment.id}
                        </Typography>
                    </Box>
                    <Stack direction="row" spacing={1}>
                        {/* <IconButton size="small"><FullscreenIcon fontSize="small" /></IconButton> */}
                        <IconButton size="small" onClick={onClose}><CloseIcon fontSize="small" /></IconButton>
                    </Stack>
                </Stack>
            </Box>

            {/* Content */}
            <Box sx={{ p: 2, flexGrow: 1, overflowY: 'auto' }}>
                {/* Route Map */}
                <Box sx={{ height: 180, bgcolor: '#e2e8f0', borderRadius: 2, overflow: 'hidden', mb: 3 }}>
                    <iframe
                        src={assignment.mapUrl}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title={`${assignment.route} Map`}
                    />
                </Box>

                {/* Timeline Analysis */}
                <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                    <AssessmentOutlinedIcon sx={{ fontSize: '1rem', color: 'primary.main' }} />
                    Timeline Analysis
                </Typography>
                <Box sx={{ px: 1, mb: 3 }}>
                    <Box sx={{ height: 4, bgcolor: '#2563eb', borderRadius: 2, width: '100%', position: 'relative', mt: 3 }}>
                        <Box sx={{ position: 'absolute', width: 12, height: 12, bgcolor: 'white', border: '2px solid #2563eb', borderRadius: '50%', top: -4, left: 0 }} />
                        <Box sx={{ position: 'absolute', width: 12, height: 12, bgcolor: '#2563eb', borderRadius: '50%', top: -4, right: 0 }} />
                    </Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mt: 1 }}>
                        <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600 }}>{assignment.time}</Typography>
                        <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600 }}>Ended: 10:30 AM</Typography>
                    </Stack>
                </Box>

                <Divider sx={{ mb: 3 }} />

                {/* Metrics Grid */}
                <Grid container spacing={2} sx={{ mb: 3 }}>
                    <Grid size={{ xs: 6, }}>
                        <Box sx={{ p: 1.5, bgcolor: '#f8fafc', borderRadius: 2 }}>
                            <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600 }}>Mileage</Typography>
                            <Typography variant="body2" sx={{ fontWeight: 800 }}>{assignment.mileage}</Typography>
                        </Box>
                    </Grid>
                    <Grid size={{ xs: 6, }}>
                        <Box sx={{ p: 1.5, bgcolor: '#f8fafc', borderRadius: 2 }}>
                            <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600 }}>Stops</Typography>
                            <Typography variant="body2" sx={{ fontWeight: 800 }}>{assignment.stops}</Typography>
                        </Box>
                    </Grid>
                    <Grid size={{ xs: 6, }}>
                        <Box sx={{ p: 1.5, bgcolor: '#f8fafc', borderRadius: 2 }}>
                            <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600 }}>Passengers</Typography>
                            <Typography variant="body2" sx={{ fontWeight: 800 }}>{assignment.passengers}</Typography>
                        </Box>
                    </Grid>
                    <Grid size={{ xs: 6, }}>
                        <Box sx={{ p: 1.5, bgcolor: '#f8fafc', borderRadius: 2 }}>
                            <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600 }}>Avg Speed</Typography>
                            <Typography variant="body2" sx={{ fontWeight: 800 }}>{assignment.avgSpeed}</Typography>
                        </Box>
                    </Grid>
                </Grid>

                {/* Driver Note */}
                <Box sx={{ p: 2, bgcolor: '#fff7ed', borderRadius: 2, border: '1px solid', borderColor: '#fed7aa', mb: 3 }}>
                    <Typography variant="caption" sx={{ fontWeight: 700, color: '#9a3412', mb: 0.5, display: 'block' }}>
                        Post-Trip Driver Note:
                    </Typography>
                    <Typography variant="body2" sx={{ fontStyle: 'italic', color: '#9a3412', fontSize: '0.75rem' }}>
                        "{assignment.note}"
                    </Typography>
                </Box>

                {/* <Button
                    fullWidth
                    variant="outlined"
                    sx={{
                        borderRadius: 2,
                        textTransform: 'none',
                        fontWeight: 700,
                        borderColor: 'divider',
                        color: 'text.primary',
                        '&:hover': { bgcolor: '#f8fafc', borderColor: 'divider' }
                    }}
                >
                    View Full Audit Log
                </Button> */}
            </Box>
        </Paper>
    );
};

export default AssignmentDetailsPanel;
