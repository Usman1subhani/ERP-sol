import React, { useState } from 'react';
import { Box, Card, Typography, Switch, Button, Stack, Divider } from '@mui/material';
import NotificationsActiveOutlinedIcon from '@mui/icons-material/NotificationsActiveOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import AppRegistrationOutlinedIcon from '@mui/icons-material/AppRegistrationOutlined';

import { notificationsData } from './data';

const Notifications = () => {
    const [criticalAlerts, setCriticalAlerts] = useState(notificationsData.criticalAlerts);
    const [workflowTriggers, setWorkflowTriggers] = useState(notificationsData.workflowTriggers);

    const handleCriticalToggle = (id) => {
        setCriticalAlerts(prevState =>
            prevState.map(item => item.id === id ? { ...item, enabled: !item.enabled } : item)
        );
    };

    const handleWorkflowToggle = (id) => {
        setWorkflowTriggers(prevState =>
            prevState.map(item => item.id === id ? { ...item, enabled: !item.enabled } : item)
        );
    };

    return (
        <Card sx={{ p: 3, height: '100%', borderRadius: 4 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={3}>
                <Stack direction="row" spacing={2}>
                    <Box sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 2,
                        backgroundColor: '#E3F2FD',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#2196F3'
                    }}>
                        <NotificationsActiveOutlinedIcon />
                    </Box>
                    <Box>
                        <Typography variant="h5" fontWeight="bold">Notifications</Typography>
                        <Typography variant="caption" color="textSecondary">EVENT-BASED TRIGGERS</Typography>
                    </Box>
                </Stack>
                <Button size="small" sx={{ fontWeight: 'bold' }}>Manage All</Button>
            </Stack>

            <Box mb={4}>
                <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 2 }}>Critical System Alerts</Typography>
                <Stack spacing={2}>
                    {criticalAlerts.map((item) => (
                        <Stack key={item.id} direction="row" justifyContent="space-between" alignItems="center">
                            <Stack direction="row" spacing={1.5} alignItems="center">
                                {item.type === 'email' ? <EmailOutlinedIcon color="action" fontSize="small" /> : <AppRegistrationOutlinedIcon color="action" fontSize="small" />}
                                <Typography variant="body2">{item.label}</Typography>
                            </Stack>
                            <Switch checked={item.enabled} onChange={() => handleCriticalToggle(item.id)} />
                        </Stack>
                    ))}
                </Stack>
            </Box>

            <Box>
                <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 2 }}>Workflow & Approval Triggers</Typography>
                <Stack spacing={2}>
                    {workflowTriggers.map((item) => (
                        <Stack key={item.id} direction="row" justifyContent="space-between" alignItems="center">
                            <Stack direction="row" spacing={1.5} alignItems="center">
                                {item.type === 'email' ? <EmailOutlinedIcon color="action" fontSize="small" /> : <AppRegistrationOutlinedIcon color="action" fontSize="small" />}
                                <Typography variant="body2">{item.label}</Typography>
                            </Stack>
                            <Switch checked={item.enabled} onChange={() => handleWorkflowToggle(item.id)} />
                        </Stack>
                    ))}
                </Stack>
            </Box>
        </Card>
    );
};

export default Notifications;
