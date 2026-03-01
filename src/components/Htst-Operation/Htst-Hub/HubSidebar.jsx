import React from 'react';
import {
    Box,
    Paper,
    Typography,
    Stack,
    Divider,
    IconButton,
    Avatar,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Chip
} from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';

const HubSidebar = ({ alerts, standbyDrivers, selectedMapUrl }) => {
    // Default location (Karachi) if nothing is selected
    const defaultMapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115814.24434720937!2d67.04381816!3d24.848037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e06602d4783%3A0xb974c5d82d43e506!2sKarachi%2C%20Karachi%20City%2C%20Sindh!5e0!3m2!1sen!2s!4v1698310000000!5m2!1sen!2s";

    return (
        <Stack spacing={3}>
            {/* Live Fleet Map Card */}
            <Paper sx={{ borderRadius: 4, overflow: 'hidden', border: '1px solid', borderColor: 'divider' }}>
                <Box sx={{ p: 1.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: '#f8fafc' }}>
                    <Stack direction="row" spacing={1} alignItems="center">
                        <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#10b981', animation: 'pulse 2s infinite' }} />
                        <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.primary', letterSpacing: 0.5 }}>LIVE FLEET MAP</Typography>
                    </Stack>
                    <IconButton size="small"><MoreVertIcon fontSize="small" /></IconButton>
                </Box>
                <Box sx={{ height: 200, width: '100%', bgcolor: '#f1f5f9' }}>
                    <iframe
                        src={selectedMapUrl || defaultMapUrl}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        title="Fleet Map"
                        key={selectedMapUrl} // Add key to force reload iframe when URL changes
                    />
                </Box>
            </Paper>

            {/* Live Alerts Card */}
            <Paper sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider', bgcolor: 'white' }}>
                <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="overline" sx={{ fontWeight: 800, color: 'text.secondary', letterSpacing: 1 }}>LIVE ALERTS</Typography>
                    <Chip label="3 NEW" size="small" sx={{ bgcolor: '#ef4444', color: 'white', fontWeight: 800, fontSize: '0.65rem', height: 20 }} />
                </Box>
                <Divider />
                <List sx={{ p: 0 }}>
                    {alerts.map((alert, index) => (
                        <ListItem key={alert.id} sx={{ px: 2, py: 1.5, borderBottom: index < alerts.length - 1 ? '1px solid' : 'none', borderColor: 'divider' }}>
                            <ListItemIcon sx={{ minWidth: 32 }}>
                                {alert.type === 'breakdown' ? <ErrorOutlineIcon sx={{ color: '#dc2626', fontSize: '1.2rem' }} /> :
                                    alert.type === 'late' ? <WarningAmberIcon sx={{ color: '#d97706', fontSize: '1.2rem' }} /> :
                                        <InfoOutlinedIcon sx={{ color: '#2563eb', fontSize: '1.2rem' }} />}
                            </ListItemIcon>
                            <ListItemText
                                primary={<Typography variant="caption" sx={{ fontWeight: 700, lineHeight: 1.3, display: 'block' }}>{alert.message}</Typography>}
                                secondary={
                                    <Stack direction="row" spacing={1} sx={{ mt: 0.25 }}>
                                        <Typography variant="caption" sx={{ color: 'text.disabled', fontSize: '0.65rem' }}>{alert.time}</Typography>
                                        <Typography variant="caption" sx={{ color: alert.type === 'breakdown' ? '#dc2626' : alert.type === 'late' ? '#d97706' : '#2563eb', fontSize: '0.65rem', fontWeight: 700 }}>• {alert.priority}</Typography>
                                    </Stack>
                                }
                            />
                        </ListItem>
                    ))}
                </List>
            </Paper>

            {/* Standby Drivers Card */}
            <Paper sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider', bgcolor: 'white' }}>
                <Box sx={{ p: 2 }}>
                    <Typography variant="overline" sx={{ fontWeight: 800, color: 'text.secondary', letterSpacing: 1 }}>AVAILABLE DRIVERS (STANDBY)</Typography>
                </Box>
                <Divider />
                <List sx={{ p: 0 }}>
                    {standbyDrivers.map((driver, index) => (
                        <ListItem
                            key={driver.id}
                            sx={{
                                px: 2,
                                py: 1.5,
                                borderBottom: index < standbyDrivers.length - 1 ? '1px solid' : 'none',
                                borderColor: 'divider',
                                '&:hover': { bgcolor: '#f8fafc' }
                            }}
                        >
                            <ListItemIcon sx={{ minWidth: 32 }}>
                                <DragIndicatorIcon sx={{ color: 'text.disabled', transform: 'rotate(90deg)', fontSize: '1rem' }} />
                            </ListItemIcon>
                            <Stack direction="row" spacing={1.5} alignItems="center" sx={{ flex: 1 }}>
                                <Avatar src={driver.img} sx={{ width: 32, height: 32, borderRadius: 1.5 }} />
                                <Box sx={{ flex: 1 }}>
                                    <Typography variant="caption" sx={{ fontWeight: 700, display: 'block' }}>{driver.name}</Typography>
                                    <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem' }}>{driver.vehicle}</Typography>
                                </Box>
                                <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#10b981' }} />
                            </Stack>
                        </ListItem>
                    ))}
                </List>
            </Paper>

            <style>
                {`
                    @keyframes pulse {
                        0% { opacity: 1; }
                        50% { opacity: 0.4; }
                        100% { opacity: 1; }
                    }
                `}
            </style>
        </Stack>
    );
};

export default HubSidebar;
