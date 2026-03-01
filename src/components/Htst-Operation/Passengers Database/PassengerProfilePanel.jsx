import React, { useState } from 'react';
import {
    Box,
    Typography,
    Stack,
    IconButton,
    Avatar,
    Chip,
    Tabs,
    Tab,
    Divider,
    Button,
    Grid,
    Link
} from '@mui/material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import CloseIcon from '@mui/icons-material/Close';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import AccessibleIcon from '@mui/icons-material/Accessible';

const PassengerProfilePanel = ({ passenger, onClose }) => {
    const [tabValue, setTabValue] = useState(0);

    if (!passenger) return null;

    const handleTabChange = (event, newValue) => {
        setTabValue(newValue);
    };

    return (
        <Box sx={{ bgcolor: 'white', borderRadius: 3, border: '1px solid', borderColor: 'divider', overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}>
            {/* Header */}
            {/* <Box sx={{ p: 2, bgcolor: '#4f46e5', color: 'white' }}> */}
            <Box sx={{ p: 2, bgcolor: 'primary.main', color: 'white' }}>
                <Stack direction="row" justifyContent="flex-end" spacing={1}>
                    {/* <IconButton sس */}
                    <IconButton size="small" sx={{ color: 'white' }} onClick={onClose}>
                        <CloseIcon fontSize="small" />
                    </IconButton>
                </Stack>
            </Box>

            <Box sx={{ px: 3, mt: -4 }}>
                <Stack direction="row" spacing={2} alignItems="flex-end">
                    <Avatar src={passenger.img} sx={{ width: 80, height: 80, border: '4px solid white', borderRadius: 2 }} />
                    <Box sx={{ pb: 1, flexGrow: 1 }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                            <Box>
                                <Typography variant="h3" sx={{ fontWeight: 800 }}>{passenger.name}</Typography>
                                <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>ID: {passenger.id}</Typography>
                            </Box>
                            <Box sx={{ textAlign: 'right' }}>
                                <Chip label={passenger.status} size="small" color="success" sx={{ height: 20, fontSize: '0.65rem', fontWeight: 800, borderRadius: 1, mb: 0.5 }} />
                                {/* <Typography variant="caption" display="block" color="textSecondary" sx={{ fontSize: '0.6rem' }}>Synced 2m ago</Typography> */}
                            </Box>
                        </Stack>
                    </Box>
                </Stack>
            </Box>

            {/* <Tabs value={tabValue} onChange={handleTabChange} sx={{ px: 2, minHeight: 40, borderBottom: '1px solid', borderColor: 'divider', '& .MuiTab-root': { minWidth: 0, px: 2, fontSize: '0.75rem', fontWeight: 700, textTransform: 'none' } }}>
                <Tab label="Profile" />
                <Tab label="Emergency" />
                <Tab label="Medical" />
                <Tab label="History" />
            </Tabs> */}

            <Box sx={{ p: 3, overflowY: 'auto', flexGrow: 1 }}>
                {/* {tabValue === 0 && ( */}
                <Stack spacing={3}>
                    <Box>
                        <Typography variant="overline" sx={{ fontWeight: 800, color: 'text.secondary', mb: 1.5, display: 'block' }}>CONTACT INFORMATION</Typography>
                        <Stack spacing={1.5}>
                            <Stack direction="row" spacing={1} alignItems="center">
                                <Box sx={{ p: 0.5, bgcolor: '#f1f5f9', borderRadius: 1 }}><EmailOutlinedIcon sx={{ fontSize: 16, color: 'text.secondary' }} /></Box>
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>{passenger.email}</Typography>
                            </Stack>
                            <Stack direction="row" spacing={1} alignItems="center">
                                <Box sx={{ p: 0.5, bgcolor: '#f1f5f9', borderRadius: 1 }}><PhoneOutlinedIcon sx={{ fontSize: 16, color: 'text.secondary' }} /></Box>
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>{passenger.phone}</Typography>
                            </Stack>
                        </Stack>
                    </Box>

                    <Box>
                        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.5 }}>
                            <Typography variant="overline" sx={{ fontWeight: 800, color: 'text.secondary' }}>HOME ADDRESS</Typography>
                            <Link href="#" sx={{ fontSize: '0.65rem', fontWeight: 800, textDecoration: 'none' }}>View on Map ↗</Link>
                        </Stack>
                        <Typography variant="body2" sx={{ fontWeight: 600, mb: 1.5 }}>{passenger.address}</Typography>
                        <Box sx={{ height: 100, borderRadius: 2, overflow: 'hidden' }}>
                            <iframe
                                src={passenger.mapUrl}
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                loading="lazy"
                                title="Mini Map"
                            />
                        </Box>
                    </Box>

                    <Grid container spacing={2}>
                        <Grid size={{ xs: 6 }}>
                            <Typography variant="overline" sx={{ fontWeight: 800, color: 'text.secondary', mb: 1, display: 'block' }}>INSTITUTE</Typography>
                            <Box sx={{ p: 1.5, bgcolor: '#f8fafc', borderRadius: 1.5, border: '1px solid', borderColor: 'divider' }}>
                                <Typography variant="subtitle2" sx={{ fontWeight: 800, fontSize: '0.75rem' }}>{passenger.institute}</Typography>
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 6 }}>
                            <Typography variant="overline" sx={{ fontWeight: 800, color: 'text.secondary', mb: 1, display: 'block' }}>ROUTE</Typography>
                            <Box sx={{ p: 1.5, bgcolor: '#f8fafc', borderRadius: 1.5, border: '1px solid', borderColor: 'divider' }}>
                                <Stack direction="row" spacing={1} alignItems="center">
                                    <Typography variant="subtitle2" sx={{ fontWeight: 800, fontSize: '0.75rem' }}>{passenger.route}</Typography>
                                    <Chip label="AM" size="small" sx={{ height: 16, fontSize: '0.6rem', fontWeight: 800, borderRadius: 0.5 }} />
                                </Stack>
                            </Box>
                        </Grid>
                    </Grid>

                    <Box>
                        <Typography variant="overline" sx={{ fontWeight: 800, color: 'text.secondary', mb: 1.5, display: 'block' }}>MEDICAL ALERTS</Typography>
                        <Stack spacing={1}>
                            {passenger.alerts.map((alert, idx) => (
                                <Chip
                                    key={idx}
                                    icon={alert.label.includes('Wheelchair') ? <AccessibleIcon /> : <WarningAmberIcon />}
                                    label={alert.label}
                                    sx={{
                                        justifyContent: 'flex-start',
                                        bgcolor: alert.type === 'error' ? '#fef2f2' : alert.type === 'warning' ? '#f5f3ff' : '#f0f9ff',
                                        color: alert.type === 'error' ? '#dc2626' : alert.type === 'warning' ? '#7c3aed' : '#0369a1',
                                        fontWeight: 700,
                                        borderRadius: 1.5,
                                        '& .MuiChip-icon': { color: 'inherit', fontSize: 16 }
                                    }}
                                />
                            ))}
                        </Stack>
                    </Box>
                </Stack>
                {/* )} */}
            </Box>

            <Box sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider' }}>
                <Stack direction="row" spacing={2}>
                    <Button variant="text" color="error" fullWidth sx={{ textTransform: 'none', fontWeight: 700 }}>Delete Record</Button>
                    <Button variant="contained" fullWidth sx={{ textTransform: 'none', fontWeight: 700, bgcolor: 'primary.main' }}>Save Changes</Button>
                </Stack>
            </Box>
        </Box>
    );
};

export default PassengerProfilePanel;
