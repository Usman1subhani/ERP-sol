import React from 'react';
import { Box, Card, Typography, Stack, Avatar, Chip } from '@mui/material';
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';

const DepartmentCard = ({ data }) => {
    return (
        <Card
            sx={{
                p: 3,
                bgcolor: 'background.paper',
                color: 'text.primary',
                borderRadius: 3,
                height: '100%',
                boxShadow: 1,
                transition: 'transform 0.2s',
                '&:hover': {
                    transform: 'translateY(-4px)'
                }
            }}
        >
            {/* Header */}
            <Stack direction="row" spacing={2} mb={4} alignItems="center">
                <Box
                    sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 2,
                        bgcolor: data.color + '33', // 20% opacity
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: data.color
                    }}
                >
                    <BusinessCenterIcon />
                </Box>
                <Box>
                    <Typography variant="h6" fontWeight="bold">{data.name}</Typography>
                    <Typography variant="caption" color="textSecondary">{data.description}</Typography>
                </Box>
            </Stack>

            {/* Details */}
            <Stack spacing={2} mb={4}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography variant="body2" color="textSecondary">Head of Dept</Typography>
                    <Stack direction="row" spacing={1} alignItems="center">
                        <Typography variant="body2" fontWeight="bold">{data.headName}</Typography>
                        <Avatar sx={{ width: 24, height: 24 }} src={`https://i.pravatar.cc/150?u=${data.id}`} />
                    </Stack>
                </Stack>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography variant="body2" color="textSecondary">Employees</Typography>
                    <Typography variant="h6" fontWeight="bold">{data.employees}</Typography>
                </Stack>
            </Stack>

            {/* Footer */}
            <Stack direction="row" justifyContent="space-between" alignItems="center" pt={2} sx={{ borderTop: '1px solid', borderColor: 'divider' }}>
                <Typography variant="caption" color="textSecondary" sx={{ textTransform: 'uppercase', letterSpacing: 0.5 }}>
                    LAST MODIFIED {data.lastModified}
                </Typography>
                <Typography variant="caption" color="#4CAF50" sx={{ textTransform: 'uppercase', letterSpacing: 0.5, fontWeight: 'bold' }}>
                    {data.status}
                </Typography>
            </Stack>
        </Card>
    );
};

export default DepartmentCard;
