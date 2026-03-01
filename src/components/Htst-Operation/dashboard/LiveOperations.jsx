import React from 'react';
import { Box, Paper, Typography, Stack, List, ListItem, ListItemIcon, Divider } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

const LiveOperations = ({ operations }) => {
    const getIcon = (type) => {
        switch (type) {
            case 'CRITICAL ALERT': return <ErrorOutlineIcon sx={{ color: '#ef4444', fontSize: '1.2rem' }} />;
            case 'HTST WARNING': return <WarningAmberIcon sx={{ color: '#f59e0b', fontSize: '1.2rem' }} />;
            case 'STATUS UPDATE': return <InfoOutlinedIcon sx={{ color: '#3b82f6', fontSize: '1.2rem' }} />;
            case 'MAINTENANCE': return <CheckCircleOutlineIcon sx={{ color: '#10b981', fontSize: '1.2rem' }} />;
            default: return <InfoOutlinedIcon sx={{ color: '#3b82f6', fontSize: '1.2rem' }} />;
        }
    };

    return (
        <Paper sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider', bgcolor: 'white', height: '100%' }}>
            <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>Live Operations</Typography>
                {/* <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 700, cursor: 'pointer' }}>VIEW ALL</Typography> */}
            </Box>

            <List sx={{ p: 0 }}>
                {operations.map((operation, index) => (
                    <React.Fragment key={operation.id}>
                        <ListItem sx={{ px: 2, py: 2, alignItems: 'flex-start' }}>
                            <ListItemIcon sx={{ minWidth: 32, mt: 0.5 }}>
                                {getIcon(operation.type)}
                            </ListItemIcon>
                            <Box sx={{ flex: 1 }}>
                                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 0.5 }}>
                                    <Box
                                        component="span"
                                        sx={{
                                            px: 1,
                                            py: 0.25,
                                            borderRadius: 1,
                                            bgcolor: operation.color + '15',
                                            color: operation.color,
                                            fontSize: '0.6rem',
                                            fontWeight: 800,
                                            textTransform: 'uppercase',
                                            letterSpacing: 0.5
                                        }}
                                    >
                                        {operation.type}
                                    </Box>
                                    <Typography variant="caption" sx={{ color: 'text.disabled', fontSize: '0.65rem' }}>
                                        {operation.time}
                                    </Typography>
                                </Stack>
                                <Typography variant="caption" sx={{ fontWeight: 800, display: 'block', mb: 0.5, lineHeight: 1.3 }}>
                                    {operation.title}
                                </Typography>
                                <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem', lineHeight: 1.3 }}>
                                    {operation.subtitle}
                                </Typography>
                            </Box>
                        </ListItem>
                        {index < operations.length - 1 && <Divider />}
                    </React.Fragment>
                ))}
            </List>
        </Paper>
    );
};

export default LiveOperations;
