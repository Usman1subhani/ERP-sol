import React from 'react';
import {
    Box,
    Typography,
    Stack,
    Chip,
    Avatar,
    Divider,
    IconButton,
    Grid
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import PersonIcon from '@mui/icons-material/Person';
import CloseIcon from '@mui/icons-material/Close';

const RouteLogDetailsPanel = ({ log, onClose }) => {
    if (!log) return null;

    return (
        <Box sx={{ bgcolor: 'white', borderRadius: 3, border: '1px solid', borderColor: 'divider', p: 2.5, height: '100%', overflowY: 'auto' }}>
            {/* Header */}
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                <Stack direction="row" spacing={1} alignItems="center">
                    <Chip
                        label={log.status}
                        size="small"
                        sx={{
                            bgcolor: log.status === 'Delayed' ? '#ffedd5' : '#f0fdf4',
                            color: log.status === 'Delayed' ? '#ea580c' : '#15803d',
                            fontWeight: 800,
                            fontSize: '0.7rem'
                        }}
                    />
                    <IconButton size="small" onClick={onClose} sx={{ color: 'text.secondary' }}>
                        <CloseIcon fontSize="small" />
                    </IconButton>
                </Stack>
                <Box sx={{ textAlign: 'right' }}>
                    <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 700 }}>Duration</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 800 }}>{log.duration}</Typography>
                </Box>
            </Stack>

            {/* Delay Reason Section */}
            {log.delayReason !== '-' && (
                <Box sx={{ bgcolor: '#fef2f2', p: 2, borderRadius: 2, mb: 3, border: '1px solid', borderColor: '#fee2e2' }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                        <Typography variant="caption" sx={{ color: '#dc2626', fontWeight: 800, textTransform: 'uppercase' }}>DELAY REASON</Typography>
                        <IconButton size="small"><EditIcon fontSize="small" sx={{ color: 'text.secondary' }} /></IconButton>
                    </Stack>
                    <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 0.5 }}>{log.delayReason}</Typography>
                    <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 500 }}>{log.delayDetail}</Typography>
                </Box>
            )}

            {/* Timeline Section */}
            <Box sx={{ mb: 4, pl: 2, position: 'relative' }}>
                <Box sx={{
                    position: 'absolute',
                    left: 20,
                    top: 10,
                    bottom: 10,
                    width: 2,
                    bgcolor: '#e2e8f0'
                }} />

                {log.timeline.map((item, index) => (
                    <Box key={index} sx={{ position: 'relative', mb: 3, pl: 3 }}>
                        <Box sx={{
                            position: 'absolute',
                            left: -4,
                            top: 6,
                            width: 10,
                            height: 10,
                            borderRadius: '50%',
                            bgcolor: item.type === 'start' ? '#10b981' : item.type === 'end' ? '#2563eb' : '#cbd5e1',
                            border: '2px solid white',
                            zIndex: 1
                        }} />

                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                            <Box>
                                <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.secondary', display: 'block' }}>{item.event}</Typography>
                                <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>{item.time}</Typography>
                                <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 500 }}>{item.location}</Typography>
                            </Box>
                            {item.diff && (
                                <Box sx={{
                                    bgcolor: item.diff.includes('late') ? '#fef2f2' : '#f0fdf4',
                                    color: item.diff.includes('late') ? '#dc2626' : '#10b981',
                                    px: 1,
                                    py: 0.25,
                                    borderRadius: 1,
                                    fontSize: '0.65rem',
                                    fontWeight: 800,
                                    border: '1px solid',
                                    borderColor: item.diff.includes('late') ? '#fee2e2' : '#dcfce7'
                                }}>
                                    {item.diff}
                                </Box>
                            )}
                        </Stack>
                    </Box>
                ))}
            </Box>

            {/* User/Vehicle Info */}
            <Grid container spacing={2}>
                <Grid size={{ xs: 6 }}>
                    <Box sx={{ p: 1.5, bgcolor: '#f8fafc', borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
                        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                            <Avatar src={log.driverImg} sx={{ width: 24, height: 24 }}>
                                <PersonIcon sx={{ fontSize: 16 }} />
                            </Avatar>
                            <Typography variant="caption" sx={{ fontWeight: 800, textTransform: 'uppercase', color: 'text.secondary' }}>DRIVER</Typography>
                        </Stack>
                        <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>{log.driver}</Typography>
                        <Typography variant="caption" color="textSecondary">ID: {log.driverId}</Typography>
                    </Box>
                </Grid>
                <Grid size ={{ xs: 6 }}>
                    <Box sx={{ p: 1.5, bgcolor: '#f8fafc', borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
                        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                            <Avatar src={log.vehicleImg} variant="rounded" sx={{ width: 24, height: 24 }}>
                                <LocalShippingIcon sx={{ fontSize: 16 }} />
                            </Avatar>
                            <Typography variant="caption" sx={{ fontWeight: 800, textTransform: 'uppercase', color: 'text.secondary' }}>VEHICLE</Typography>
                        </Stack>
                        <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>{log.vehicle}</Typography>
                        <Typography variant="caption" color="textSecondary">{log.vehicleModel}</Typography>
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
};

export default RouteLogDetailsPanel;
