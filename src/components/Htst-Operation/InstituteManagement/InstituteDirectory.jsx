import React from 'react';
import { useTheme } from '@mui/material/styles';
import {
    Box,
    Typography,
    Stack,
    Chip,
    List,
    ListItemButton
} from '@mui/material';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';

const InstituteDirectory = ({ data, selectedId, onSelect }) => {
    const theme = useTheme();

    const getStatusColor = (status) => {
        switch (status) {
            case 'Active': return 'success';
            case 'Audit': return 'warning';
            case 'Inactive': return 'default';
            default: return 'primary';
        }
    };

    return (
        <Box sx={{ bgcolor: 'white', borderRadius: 3, border: '1px solid', borderColor: 'divider', overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 800, color: 'text.secondary', textTransform: 'uppercase', letterSpacing: 1 }}>
                    DIRECTORY
                </Typography>
                <Typography variant="caption" color="textSecondary">
                    Sorted by Name
                </Typography>
            </Box>
            <List sx={{ p: 1, overflowY: 'auto', flexGrow: 1 }}>
                {data.map((item) => (
                    <ListItemButton
                        key={item.id}
                        selected={selectedId === item.id}
                        onClick={() => onSelect(item)}
                        sx={{
                            borderRadius: 2,
                            p: 2,
                            mb: 1,
                            flexDirection: 'column',
                            alignItems: 'flex-start',
                            border: '1px solid',
                            borderColor: selectedId === item.id ? 'primary.main' : 'transparent',
                            '&.Mui-selected': {
                                bgcolor: 'primary.lighter',
                                '&:hover': { bgcolor: 'primary.lighter' }
                            }
                        }}
                    >
                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ width: '100%', mb: 1 }}>
                            <Typography variant="subtitle1" sx={{ fontWeight: 800, color: 'text.primary' }}>
                                {item.name}
                            </Typography>
                            <Chip
                                label={item.status}
                                size="small"
                                color={getStatusColor(item.status)}
                                sx={{ height: 20, fontSize: '0.65rem', fontWeight: 700, borderRadius: 1 }}
                            />
                        </Stack>
                        <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.disabled', mb: 0.5, display: 'block' }}>
                            ID: {item.id}
                        </Typography>
                        <Stack direction="row" spacing={0.5} alignItems="center">
                            <LocationOnOutlinedIcon sx={{ fontSize: '0.875rem', color: 'text.secondary' }} />
                            <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 500 }}>
                                {item.shortAddress}
                            </Typography>
                        </Stack>
                    </ListItemButton>
                ))}
            </List>
        </Box>
    );
};

export default InstituteDirectory;
