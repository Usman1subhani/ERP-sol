import React from 'react';
import { Box, Card, Typography, Chip, Stack } from '@mui/material';
import DevicesOtherOutlinedIcon from '@mui/icons-material/DevicesOtherOutlined';
import LanguageIcon from '@mui/icons-material/Language';
import SmartphoneIcon from '@mui/icons-material/Smartphone';
import GppBadIcon from '@mui/icons-material/GppBad';

import { platformsData } from './data';

const getIcon = (iconName) => {
    switch (iconName) {
        case 'web': return <LanguageIcon sx={{ fontSize: 20 }} />;
        case 'mobile': return <SmartphoneIcon sx={{ fontSize: 20 }} />;
        case 'legacy': return <GppBadIcon sx={{ fontSize: 20 }} />;
        default: return <DevicesOtherOutlinedIcon sx={{ fontSize: 20 }} />;
    }
};

const Platforms = () => {
    return (
        <Card sx={{ p: 3, height: '100%', borderRadius: 4 }}>
            <Stack direction="row" spacing={2} mb={4}>
                <Box sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 2,
                    backgroundColor: '#E8F5E9',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#4CAF50'
                }}>
                    <DevicesOtherOutlinedIcon />
                </Box>
                <Box>
                    <Typography variant="h5" fontWeight="bold">Platforms</Typography>
                    <Typography variant="caption" color="textSecondary">ACCESS ENDPOINTS</Typography>
                </Box>
            </Stack>

            <Stack spacing={2}>
                {platformsData.map((platform) => (
                    <Box key={platform.id} sx={{ p: 2, bgcolor: '#F8F9FA', borderRadius: 2 }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Stack direction="row" spacing={2} alignItems="center">
                                <Box sx={{ color: 'text.secondary' }}>
                                    {getIcon(platform.icon)}
                                </Box>
                                <Box>
                                    <Typography variant="subtitle2" fontWeight="bold">{platform.title}</Typography>
                                    <Typography variant="caption" color="textSecondary">{platform.subtitle}</Typography>
                                </Box>
                            </Stack>
                            <Chip
                                label={platform.status}
                                size="small"
                                sx={{
                                    borderRadius: 1,
                                    bgcolor: platform.status === 'ENABLED' ? '#E8F5E9' : '#ECEFF1',
                                    color: platform.status === 'ENABLED' ? '#2E7D32' : '#607D8B',
                                    fontSize: '0.7rem',
                                    fontWeight: 'bold'
                                }}
                            />
                        </Stack>
                    </Box>
                ))}
            </Stack>
        </Card>
    );
};

export default Platforms;
