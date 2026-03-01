import React from 'react';
import { Box, Typography, Paper, Stack, Chip, Button, Alert, AlertTitle } from '@mui/material';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import LightbulbOutlinedIcon from '@mui/icons-material/LightbulbOutlined';

const AbnormalUsage = ({ data }) => {
    return (
        <Stack spacing={2}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="h5" fontWeight={600}>
                    Abnormal Usage
                </Typography>
                <Chip label="2 New" size="small" color="error" sx={{ bgcolor: '#FFEBEE', color: '#D32F2F', fontWeight: 'bold' }} />
            </Stack>

            {/* Critical Alert */}
            <Paper elevation={0} sx={{ p: 2, borderRadius: 2, bgcolor: '#FFF5F5', border: '1px solid', borderColor: '#FFEBEE' }}>
                <Stack direction="row" spacing={2}>
                    <WarningAmberIcon sx={{ color: '#D32F2F', mt: 0.5 }} />
                    <Box>
                        <Typography variant="subtitle1" fontWeight={700} color="#D32F2F">
                            Merc Sprinter • VN-201
                        </Typography>
                        <Typography variant="caption" color="text.secondary" display="block" mb={1}>
                            Consumption +25% above avg over last 3 fill-ups.
                        </Typography>
                        <Button size="small" color="error" sx={{ p: 0, textTransform: 'none', fontWeight: 600 }}>
                            Investigate
                        </Button>
                    </Box>
                </Stack>
            </Paper>

            {/* Info Alert */}
            <Paper elevation={0} sx={{ p: 2, borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
                <Stack direction="row" spacing={2}>
                    <InfoOutlinedIcon sx={{ color: 'grey.500', mt: 0.5 }} />
                    <Box>
                        <Typography variant="subtitle2" fontWeight={600}>
                            Frequent Stops
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            Driver James Wilson logged 3 stops in 4 hours.
                        </Typography>
                    </Box>
                </Stack>
            </Paper>

            {/* Tip Alert */}
            {/* <Paper elevation={0} sx={{ p: 2, borderRadius: 2, bgcolor: '#E3F2FD', border: '1px solid', borderColor: '#BBDEFB' }}>
                <Stack direction="row" spacing={2}>
                    <LightbulbOutlinedIcon sx={{ color: '#1976D2', mt: 0.5 }} />
                    <Box>
                        <Typography variant="subtitle2" fontWeight={600} color="#1565C0">
                            Efficiency Tip
                        </Typography>
                        <Typography variant="caption" color="#1E88E5">
                            Switch vehicle LX-900 to Route B to save approx. $45/week based on current fuel prices.
                        </Typography>
                    </Box>
                </Stack>
            </Paper> */}
        </Stack>
    );
};

export default AbnormalUsage;
