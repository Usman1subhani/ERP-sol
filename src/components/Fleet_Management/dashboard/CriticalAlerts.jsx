import React from 'react';
import { Box, Typography, Stack, Avatar, Chip, Link } from '@mui/material';
import MainCard from 'components/cards/MainCard';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import LocalGasStationOutlinedIcon from '@mui/icons-material/LocalGasStationOutlined';

const iconMap = {
    critical: <WarningAmberIcon sx={{ fontSize: '1.2rem' }} />,
    warning: <BuildOutlinedIcon sx={{ fontSize: '1.2rem' }} />,
    info: <LocalGasStationOutlinedIcon sx={{ fontSize: '1.2rem' }} />
};

const CriticalAlerts = ({ alerts }) => {
    return (
        <MainCard title={
            <Stack direction="row" spacing={1} alignItems="center">
                <WarningAmberIcon sx={{ color: 'warning.main' }} />
                <Typography variant="h4">Critical Alerts</Typography>
                <Chip label="4 New" size="small" color="error" sx={{ height: 20, fontSize: '0.65rem', fontWeight: 700 }} />
            </Stack>
        }>
            <Stack spacing={2}>
                {alerts.map((alert) => (
                    <Box
                        key={alert.id}
                        sx={{
                            p: 2,
                            borderRadius: 2,
                            border: '1px solid',
                            borderColor: 'divider',
                            position: 'relative',
                            '&:hover': { bgcolor: 'grey.50' }
                        }}
                    >
                        <Stack direction="row" spacing={2} alignItems="flex-start">
                            <Avatar
                                variant="rounded"
                                sx={{
                                    bgcolor: `${alert.color}15`,
                                    color: alert.color,
                                    width: 32,
                                    height: 32
                                }}
                            >
                                {iconMap[alert.type] || <WarningAmberIcon sx={{ fontSize: '1.2rem' }} />}
                            </Avatar>
                            <Box sx={{ flexGrow: 1 }}>
                                <Typography variant="subtitle2" fontWeight={700}>{alert.title}</Typography>
                                <Typography variant="caption" color="textSecondary">{alert.subtitle}</Typography>
                            </Box>
                            <Typography variant="caption" color="textSecondary" sx={{ whiteSpace: 'nowrap' }}>
                                {alert.time}
                            </Typography>
                        </Stack>
                    </Box>
                ))}
                <Box sx={{ textAlign: 'center', pt: 1 }}>
                    <Link href="#" underline="hover" sx={{ fontSize: '0.75rem', fontWeight: 600 }}>View All Alerts</Link>
                </Box>
            </Stack>
        </MainCard>
    );
};

export default CriticalAlerts;
