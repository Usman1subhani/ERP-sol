import React from 'react';
import { Card, Typography, Stack, Box } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

const NewDepartmentCard = () => {
    return (
        <Card
            sx={{
                p: 3,
                bgcolor: 'transparent',
                color: 'text.primary',
                borderRadius: 3,
                height: '100%',
                border: '2px dashed',
                borderColor: 'divider',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                minHeight: 280,
                '&:hover': {
                    borderColor: '#2196F3',
                    bgcolor: 'rgba(33, 150, 243, 0.05)'
                }
            }}
        >
            <Stack alignItems="center" spacing={2}>
                <Box
                    sx={{
                        width: 48,
                        height: 48,
                        borderRadius: '50%',
                        bgcolor: 'action.hover',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                >
                    <AddIcon sx={{ color: 'text.secondary' }} />
                </Box>
                <Typography variant="body1" color="textSecondary">New Department</Typography>
            </Stack>
        </Card>
    );
};

export default NewDepartmentCard;
