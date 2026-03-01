import React from 'react';
import { Box, Card, Typography, Stack, Chip } from '@mui/material';
import GroupsIcon from '@mui/icons-material/Groups';
import WarningIcon from '@mui/icons-material/Warning';

import { deptStatsData } from './data';

const DeptStatsCards = () => {
    return (
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} mb={4}>
            {deptStatsData.map((stat) => (
                <Card
                    key={stat.id}
                    sx={{
                        p: 3,
                        flex: 1,
                        bgcolor: 'background.paper',
                        color: 'text.primary',
                        borderRadius: 3,
                        boxShadow: 1
                    }}
                >
                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2}>
                        <Typography variant="body2" color="textSecondary">{stat.title}</Typography>
                        {stat.icon === 'active' && <Chip label="ACTIVE" size="small" sx={{ bgcolor: '#1B5E20', color: '#4CAF50', fontSize: '0.6rem', height: 20, borderRadius: 0.5 }} />}
                        {stat.icon === 'users' && <GroupsIcon sx={{ color: '#2196F3' }} />}
                        {stat.icon === 'warning' && <WarningIcon sx={{ color: '#FF9800' }} />}
                    </Stack>
                    <Stack direction="row" alignItems="baseline" spacing={1}>
                        <Typography variant="h3" fontWeight="bold">{stat.value}</Typography>
                        <Typography
                            variant="caption"
                            sx={{
                                color: stat.change.startsWith('+') ? '#4CAF50' : '#F44336',
                                fontWeight: 'bold'
                            }}
                        >
                            {stat.change}
                        </Typography>
                    </Stack>
                </Card>
            ))}
        </Stack>
    );
};

export default DeptStatsCards;
