import React from 'react';
import {
    Box,
    Paper,
    Typography,
    Stack,
    Divider,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Chip,
    Button
} from '@mui/material';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import FileUploadOutlinedIcon from '@mui/icons-material/FileUploadOutlined';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import SyncIcon from '@mui/icons-material/Sync';

const MiSidebar = ({ alerts }) => {
    return (
        <Stack spacing={3}>
            {/* Alerts & Reminders */}
            <Paper sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider', overflow: 'hidden' }}>
                <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: '#f8fafc' }}>
                    <Stack direction="row" spacing={1} alignItems="center">
                        <NotificationsNoneIcon sx={{ color: '#d97706', fontSize: '1.2rem' }} />
                        <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>Alerts & Reminders</Typography>
                    </Stack>
                    <Chip label="5 New" size="small" sx={{ bgcolor: '#fee2e2', color: '#dc2626', fontWeight: 800, fontSize: '0.65rem', height: 20 }} />
                </Box>
                <Divider />
                <List sx={{ p: 0 }}>
                    {alerts.map((alert, index) => (
                        <ListItem key={alert.id} sx={{ px: 2, py: 2, borderBottom: index < alerts.length - 1 ? '1px solid' : 'none', borderColor: 'divider', alignItems: 'flex-start' }}>
                            <ListItemIcon sx={{ minWidth: 28, mt: 0.5 }}>
                                {alert.type === 'error' ? <ErrorOutlineIcon sx={{ color: '#dc2626', fontSize: '1.1rem' }} /> : <WarningAmberIcon sx={{ color: '#d97706', fontSize: '1.1rem' }} />}
                            </ListItemIcon>
                            <Box sx={{ flex: 1 }}>
                                <Typography variant="caption" sx={{ fontWeight: 800, display: 'block', mb: 0.5 }}>{alert.title}</Typography>
                                <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, lineHeight: 1.3, display: 'block', mb: 1 }}>
                                    {alert.message}
                                </Typography>
                                {alert.action && (
                                    <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 800, cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}>
                                        {alert.action}
                                    </Typography>
                                )}
                            </Box>
                        </ListItem>
                    ))}
                </List>
                <Box sx={{ p: 2, bgcolor: '#f8fafc', textAlign: 'center' }}>
                    <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 800, cursor: 'pointer' }}>View All Alerts</Typography>
                </Box>
            </Paper>

            {/* Quick Actions */}
            <Paper sx={{ p: 2, borderRadius: 4, border: '1px solid', borderColor: 'divider' }}>
                <Typography variant="overline" sx={{ fontWeight: 800, color: 'text.secondary', mb: 2, display: 'block' }}>Quick Actions</Typography>
                <Stack spacing={1.5}>
                    <Button
                        fullWidth
                        variant="outlined"
                        startIcon={<FileUploadOutlinedIcon />}
                        sx={{
                            justifyContent: 'space-between',
                            textTransform: 'none',
                            fontWeight: 700,
                            borderRadius: 2,
                            borderColor: 'divider',
                            color: 'text.primary',
                            py: 1.2,
                            '& .MuiButton-startIcon': { color: 'primary.main' },
                            '&:hover': { bgcolor: '#f8fafc', borderColor: 'divider' }
                        }}
                    >
                        Upload Document
                    </Button>
                    <Button
                        fullWidth
                        variant="outlined"
                        startIcon={<MailOutlineIcon />}
                        sx={{
                            justifyContent: 'space-between',
                            textTransform: 'none',
                            fontWeight: 700,
                            borderRadius: 2,
                            borderColor: 'divider',
                            color: 'text.primary',
                            py: 1.2,
                            '& .MuiButton-startIcon': { color: 'primary.main' },
                            '&:hover': { bgcolor: '#f8fafc', borderColor: 'divider' }
                        }}
                    >
                        Email Bulk Reminder
                    </Button>
                    <Button
                        fullWidth
                        variant="outlined"
                        startIcon={<SyncIcon />}
                        sx={{
                            justifyContent: 'space-between',
                            textTransform: 'none',
                            fontWeight: 700,
                            borderRadius: 2,
                            borderColor: 'divider',
                            color: 'text.primary',
                            py: 1.2,
                            '& .MuiButton-startIcon': { color: 'primary.main' },
                            '&:hover': { bgcolor: '#f8fafc', borderColor: 'divider' }
                        }}
                    >
                        Sync with HR System
                    </Button>
                </Stack>
            </Paper>
        </Stack>
    );
};

export default MiSidebar;
