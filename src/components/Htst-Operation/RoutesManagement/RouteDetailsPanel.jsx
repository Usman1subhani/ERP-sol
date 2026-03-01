import React, { useState, useEffect } from 'react';
import {
    Box,
    Typography,
    Stack,
    IconButton,
    Paper,
    Button,
    Divider,
    List,
    ListItem,
    ListItemIcon,
    Chip,
    ListItemText,
    Avatar,
    Menu,
    MenuItem,
    Grid
} from '@mui/material';
import LayersIcon from '@mui/icons-material/Layers';
import GpsFixedIcon from '@mui/icons-material/GpsFixed';
import ReportProblemOutlinedIcon from '@mui/icons-material/ReportProblemOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import AddIcon from '@mui/icons-material/Add';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CloseIcon from '@mui/icons-material/Close';

const DRIVERS_LIST = [
    { name: 'Marcus J.', img: 'https://mui.com/static/images/avatar/1.jpg' },
    { name: 'Sarah L.', img: 'https://mui.com/static/images/avatar/2.jpg' },
    { name: 'Alex M.', img: 'https://mui.com/static/images/avatar/3.jpg' }
];

const RouteDetailsPanel = ({ route, onClose }) => {
    const [stops, setStops] = useState([]);
    const [driver, setDriver] = useState(null);
    const [institutes, setInstitutes] = useState(['Science Dept']);
    const [anchorEl, setAnchorEl] = useState(null);

    useEffect(() => {
        if (route) {
            setStops(route.stops || []);
            setDriver(route.driver === 'Unassigned' ? null : { name: route.driver, img: route.driverImg });
        }
    }, [route]);

    if (!route) {
        return (
            <Paper sx={{ p: 3, height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
                <Typography color="textSecondary">Select a route to view details</Typography>
            </Paper>
        );
    }

    const handleAssignClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleAssignClose = (selectedDriver) => {
        if (selectedDriver) {
            setDriver(selectedDriver);
        }
        setAnchorEl(null);
    };

    const handleAddStop = () => {
        const newStop = {
            id: `S${stops.length + 1}`,
            name: 'New Stop',
            subtitle: 'Additional Pickup',
            time: '00:00 AM',
            type: 'stop'
        };
        setStops([...stops, newStop]);
    };

    const handleAddInstitute = () => {
        setInstitutes([...institutes, 'New Institute']);
    };

    const handleDeleteInstitute = (index) => {
        setInstitutes(institutes.filter((_, i) => i !== index));
    };

    return (
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', gap: 2 }}>
            {/* Map Section */}
            <Paper sx={{ position: 'relative', height: 280, borderRadius: 3, overflow: 'hidden', border: '1px solid', borderColor: 'divider' }}>
                <Box sx={{ position: 'absolute', top: 12, right: 12, zIndex: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <IconButton size="small" sx={{ bgcolor: 'white', boxShadow: 1, '&:hover': { bgcolor: '#f1f5f9' } }}>
                        <LayersIcon fontSize="small" />
                    </IconButton>
                    <IconButton size="small" sx={{ bgcolor: 'white', boxShadow: 1, '&:hover': { bgcolor: '#f1f5f9' } }}>
                        <GpsFixedIcon fontSize="small" />
                    </IconButton>
                </Box>
                <iframe
                    src={route.mapUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    title={`${route.name} Map`}
                />
                {/* <Box sx={{ position: 'absolute', bottom: 12, left: 12, zIndex: 1 }}>
                    <Paper sx={{ p: 1, borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
                        <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', fontWeight: 800, fontSize: '0.65rem' }}>DISTANCE</Typography>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{route.distance}</Typography>
                    </Paper>
                </Box> */}
            </Paper>

            {/* Details Section */}
            <Paper sx={{ p: 2, borderRadius: 3, border: '1px solid', borderColor: 'divider', bgcolor: 'white', flex: 1, overflow: 'auto' }}>
                {/* Header */}
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                    <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 800, color: 'text.primary' }}>Route Details</Typography>
                        <Typography variant="caption" sx={{ fontWeight: 600, color: 'primary.main', display: 'block' }}>
                            {route.id} - {route.name}
                        </Typography>
                    </Box>
                    <Stack direction="row" spacing={1}>
                        <Button
                            variant="outlined"
                            size="small"
                            startIcon={<EditOutlinedIcon sx={{ fontSize: '1rem !important' }} />}
                            sx={{ textTransform: 'none', fontWeight: 700, borderRadius: 2, fontSize: '0.75rem', borderColor: 'divider', color: 'text.primary' }}
                        >
                            Edit
                        </Button>
                        <Button
                            variant="contained"
                            size="small"
                            sx={{ textTransform: 'none', fontWeight: 700, borderRadius: 2, fontSize: '0.75rem', bgcolor: 'primary.main', px: 2 }}
                        >
                            Save
                        </Button>
                    </Stack>
                </Stack>

                <Divider sx={{ my: 2 }} />

                {/* Personnel Assignment */}
                <Box sx={{ mb: 3 }}>
                    <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.secondary', mb: 1.5, display: 'block', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                        Personnel Assignment
                    </Typography>

                    <Box sx={{ mb: 2 }}>
                        <Typography variant="caption" sx={{ fontWeight: 700, mb: 1, display: 'block' }}>Driver</Typography>
                        {!driver ? (
                            <Paper
                                variant="outlined"
                                sx={{
                                    p: 1,
                                    borderRadius: 2,
                                    bgcolor: '#fff5f5',
                                    borderColor: '#fee2e2',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between'
                                }}
                            >
                                <Stack direction="row" spacing={1} alignItems="center">
                                    <ReportProblemOutlinedIcon sx={{ color: '#dc2626', fontSize: '1.2rem' }} />
                                    <Typography variant="caption" sx={{ color: '#dc2626', fontWeight: 700 }}>Required</Typography>
                                </Stack>
                                <Button
                                    size="small"
                                    onClick={handleAssignClick}
                                    sx={{ textTransform: 'none', fontWeight: 700, fontSize: '0.7rem', color: 'primary.main' }}
                                >
                                    Assign
                                </Button>
                                <Menu
                                    anchorEl={anchorEl}
                                    open={Boolean(anchorEl)}
                                    onClose={() => handleAssignClose(null)}
                                >
                                    {DRIVERS_LIST.map((d) => (
                                        <MenuItem key={d.name} onClick={() => handleAssignClose(d)} sx={{ gap: 1.5 }}>
                                            <Avatar src={d.img} sx={{ width: 24, height: 24 }} />
                                            <Typography variant="caption" sx={{ fontWeight: 600 }}>{d.name}</Typography>
                                        </MenuItem>
                                    ))}
                                </Menu>
                            </Paper>
                        ) : (
                            <Paper
                                variant="outlined"
                                sx={{
                                    p: 1,
                                    borderRadius: 2,
                                    bgcolor: '#f8fafc',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between'
                                }}
                            >
                                <Stack direction="row" spacing={1.5} alignItems="center">
                                    <Avatar src={driver.img} sx={{ width: 32, height: 32, border: '2px solid white' }} />
                                    <Box>
                                        <Typography variant="caption" sx={{ fontWeight: 700, display: 'block' }}>{driver.name}</Typography>
                                        <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem' }}>Primary Driver</Typography>
                                    </Box>
                                </Stack>
                                <IconButton size="small" onClick={handleAssignClick}>
                                    <KeyboardArrowDownIcon fontSize="small" />
                                </IconButton>
                            </Paper>
                        )}
                    </Box>

                    <Grid container spacing={2}>
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <Typography variant="caption" sx={{ fontWeight: 700, mb: 0.5, display: 'block' }}>Vehicle</Typography>
                            <Box sx={{ bgcolor: '#f8fafc', p: 1, borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
                                <Typography variant="caption" sx={{ fontWeight: 600 }}>{route.vehicle} | {route.vehicleType === 'Bus' ? 'Coach' : 'Ford Transit'}</Typography>
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <Typography variant="caption" sx={{ fontWeight: 700, mb: 0.5, display: 'block' }}>Capacity</Typography>
                            <Box sx={{ bgcolor: '#f8fafc', p: 1, borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
                                <Typography variant="caption" sx={{ fontWeight: 600 }}>12 / 15 Seats</Typography>
                            </Box>
                        </Grid>
                    </Grid>
                </Box>

                {/* Route Timeline */}
                <Box sx={{ mb: 3 }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.5 }}>
                        <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.secondary', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                            Route Timeline
                        </Typography>
                        <Button
                            startIcon={<AddIcon sx={{ fontSize: '1rem !important' }} />}
                            size="small"
                            onClick={handleAddStop}
                            sx={{ textTransform: 'none', fontWeight: 800, fontSize: '0.7rem', color: 'primary.main' }}
                        >
                            Add Stop
                        </Button>
                    </Stack>

                    <List sx={{ p: 0, position: 'relative' }}>
                        {stops.map((stop, index) => (
                            <ListItem key={stop.id} sx={{ px: 0, py: 1, alignItems: 'flex-start' }}>
                                <ListItemIcon sx={{ minWidth: 28, mt: 0.5, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                    {index === 0 ? (
                                        <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: 'success.main', zIndex: 1 }} />
                                    ) : index === stops.length - 1 ? (
                                        <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: 'common.black', zIndex: 1 }} />
                                    ) : (
                                        <Box sx={{ width: 10, height: 10, borderRadius: '50%', border: '2px solid', borderColor: 'primary.main', bgcolor: 'white', zIndex: 1 }} />
                                    )}
                                    {index < stops.length - 1 && (
                                        <Box sx={{ width: '2px', bgcolor: 'divider', position: 'absolute', top: 24, bottom: -8, left: 13, zIndex: 0 }} />
                                    )}
                                </ListItemIcon>
                                <ListItemText
                                    primary={
                                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                                            <Typography variant="caption" sx={{ fontWeight: 700 }}>{stop.name}</Typography>
                                            <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary', fontSize: '0.65rem' }}>{stop.time || '10:00 AM'}</Typography>
                                        </Stack>
                                    }
                                    secondary={
                                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                                            <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem' }}>
                                                {stop.type === 'start' ? 'Start Point' : stop.type === 'end' ? 'End Point' : stop.subtitle || 'Pickup 8 pax'}
                                            </Typography>
                                            <IconButton size="small" sx={{ p: 0.5 }}>
                                                <LocationOnIcon sx={{ fontSize: '0.9rem', color: 'text.disabled' }} />
                                            </IconButton>
                                        </Stack>
                                    }
                                    sx={{ m: 0 }}
                                />
                            </ListItem>
                        ))}
                    </List>
                </Box>

                {/* Associated Institutes */}
                <Box>
                    <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.secondary', mb: 1.5, display: 'block', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                        Associated Institutes
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                        {institutes.map((inst, index) => (
                            <Chip
                                key={index}
                                label={inst}
                                size="small"
                                onDelete={() => handleDeleteInstitute(index)}
                                deleteIcon={<CloseIcon sx={{ fontSize: '0.8rem !important' }} />}
                                sx={{
                                    bgcolor: '#f1f5f9',
                                    fontWeight: 600,
                                    fontSize: '0.7rem',
                                    borderRadius: 1.5,
                                    '& .MuiChip-label': { px: 1 }
                                }}
                            />
                        ))}
                        <Button
                            startIcon={<AddIcon sx={{ fontSize: '1rem !important' }} />}
                            size="small"
                            onClick={handleAddInstitute}
                            sx={{ textTransform: 'none', fontWeight: 700, fontSize: '0.7rem', color: 'primary.main' }}
                        >
                            Add Institute
                        </Button>
                    </Box>
                </Box>
            </Paper>
        </Box>
    );
};

export default RouteDetailsPanel;
