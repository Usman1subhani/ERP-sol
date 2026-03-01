import React from 'react';
import { useTheme, alpha } from '@mui/material/styles';
import { Box, Typography, Stack, Chip } from '@mui/material';
import MainCard from 'components/cards/MainCard';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import { CRITICAL_ALERTS } from 'data/vehicles';

const CriticalAlerts = () => {
    const theme = useTheme();

    return (
        <MainCard sx={{ height: '100%' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>CRITICAL ALERTS</Typography>
                <Chip
                    label="3 Active"
                    size="small"
                    sx={{
                        bgcolor: alpha(theme.palette.error.main, 0.1),
                        color: theme.palette.error.main,
                        fontWeight: 700,
                        borderRadius: 1.5
                    }}
                />
            </Stack>

            <Stack spacing={2}>
                {CRITICAL_ALERTS.map((alert) => (
                    <Box
                        key={alert.id}
                        sx={{
                            p: 2,
                            borderRadius: 2.5,
                            bgcolor: alert.type === 'error' ? alpha(theme.palette.error.main, 0.05) : alpha(theme.palette.warning.main, 0.05),
                            borderLeft: '4px solid',
                            borderColor: alert.type === 'error' ? theme.palette.error.main : theme.palette.warning.main
                        }}
                    >
                        <Stack direction="row" spacing={1.5} alignItems="flex-start">
                            {alert.type === 'error' ?
                                <ErrorOutlineIcon sx={{ color: theme.palette.error.main, mt: 0.25 }} /> :
                                <WarningAmberIcon sx={{ color: theme.palette.warning.main, mt: 0.25 }} />
                            }
                            <Box>
                                <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>{alert.title}</Typography>
                                <Typography variant="caption" color="textSecondary">{alert.description}</Typography>
                            </Box>
                        </Stack>
                    </Box>
                ))}
            </Stack>
        </MainCard>
    );
};

export default CriticalAlerts;
