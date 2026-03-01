import React, { useState } from 'react';
import { useTheme } from '@mui/material/styles';
import {
    Box,
    Typography,
    Stack,
    IconButton,
    Avatar,
    Chip,
    Tabs,
    Tab,
    Grid,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Divider
} from '@mui/material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import VerifiedIcon from '@mui/icons-material/Verified';
import BusinessOutlinedIcon from '@mui/icons-material/BusinessOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';

const InstituteDetails = ({ institute }) => {
    const theme = useTheme();
    const [tabValue, setTabValue] = useState(0);

    if (!institute) {
        return (
            <Box sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'white', borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
                <Typography color="textSecondary">Select an institute to view details</Typography>
            </Box>
        );
    }

    const handleTabChange = (event, newValue) => {
        setTabValue(newValue);
    };

    return (
        <Box sx={{ bgcolor: 'white', borderRadius: 3, border: '1px solid', borderColor: 'divider', overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}>
            {/* Header */}
            <Box sx={{ p: 3, borderBottom: '1px solid', borderColor: 'divider' }}>
                <Stack direction="row" spacing={3} alignItems="center">
                    <Avatar
                        src={institute.img}
                        variant="rounded"
                        sx={{ width: 80, height: 80, borderRadius: 2 }}
                    />
                    <Box sx={{ flexGrow: 1 }}>
                        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                            <Typography variant="h3" sx={{ fontWeight: 800 }}>{institute.name}</Typography>
                            <VerifiedIcon color="success" sx={{ fontSize: '1.25rem' }} />
                        </Stack>
                        <Stack direction="row" spacing={2} color="textSecondary">
                            <Typography variant="caption" sx={{ fontWeight: 700 }}># {institute.id}</Typography>
                            <Stack direction="row" spacing={0.5} alignItems="center">
                                <BusinessOutlinedIcon sx={{ fontSize: '1rem' }} />
                                <Typography variant="caption" sx={{ fontWeight: 700 }}>{institute.type}</Typography>
                            </Stack>
                            <Typography variant="caption" sx={{ fontWeight: 700 }}>• {institute.grades}</Typography>
                        </Stack>
                    </Box>
                    <Stack direction="row" spacing={1}>
                        <IconButton size="small" sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 1.5 }}>
                            <EditOutlinedIcon fontSize="small" />
                        </IconButton>
                        <IconButton size="small" sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 1.5 }}>
                            <DeleteOutlineOutlinedIcon fontSize="small" color="error" />
                        </IconButton>
                    </Stack>
                </Stack>
            </Box>

            {/* Tabs */}
            {/* <Box sx={{ px: 3, borderBottom: '1px solid', borderColor: 'divider' }}>
                <Tabs value={tabValue} onChange={handleTabChange} sx={{ '& .MuiTab-root': { textTransform: 'none', fontWeight: 700, minWidth: 100, py: 2 } }}>
                    <Tab label="General Info" />
                    <Tab label="Contacts" />
                    <Tab label="Logistics & Routes" />
                    <Tab label="Compliance" />
                </Tabs>
            </Box> */}

            {/* Content */}
            <Box sx={{ p: 3, overflowY: 'auto', flexGrow: 1 }}>
                {/* Tabs */}
                {/* {tabValue === 0 && ( */}
                <Grid container spacing={4}>
                    <Grid size={{ xs: 12, md: 7 }}>
                        <Box sx={{ p: 3, bgcolor: '#f8fafc', borderRadius: 3, mb: 4 }}>
                            <Typography variant="overline" sx={{ fontWeight: 800, color: 'text.secondary', display: 'block', mb: 2 }}>
                                PRIMARY DETAILS
                            </Typography>
                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12 }}>
                                    <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 700 }}>Full Address</Typography>
                                    <Typography variant="body2" sx={{ fontWeight: 600, mt: 0.5 }}>{institute.address}</Typography>
                                </Grid>
                                <Grid size={{ xs: 6 }}>
                                    <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 700 }}>Operating Hours</Typography>
                                    <Typography variant="body2" sx={{ fontWeight: 600, mt: 0.5 }}>{institute.operatingHours}</Typography>
                                </Grid>
                                <Grid size={{ xs: 6 }}>
                                    <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 700 }}>Time Zone</Typography>
                                    <Typography variant="body2" sx={{ fontWeight: 600, mt: 0.5 }}>{institute.timezone}</Typography>
                                </Grid>
                                <Grid size={{ xs: 6 }}>
                                    <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 700 }}>Phone</Typography>
                                    <Typography variant="body2" color="primary" sx={{ fontWeight: 600, mt: 0.5 }}>{institute.contactInfo.phone}</Typography>
                                </Grid>
                                <Grid size={{ xs: 6 }}>
                                    <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 700 }}>Email</Typography>
                                    <Typography variant="body2" color="primary" sx={{ fontWeight: 600, mt: 0.5 }}>{institute.contactInfo.email}</Typography>
                                </Grid>
                            </Grid>
                        </Box>

                        <Box sx={{ p: 3, bgcolor: '#f8fafc', borderRadius: 3 }}>
                            <Typography variant="overline" sx={{ fontWeight: 800, color: 'text.secondary', display: 'block', mb: 2 }}>
                                TRANSPORT SPECS
                            </Typography>
                            <List sx={{ p: 0 }}>
                                {institute.transportSpecs.map((spec, idx) => (
                                    <ListItem key={idx} sx={{ px: 0, alignItems: 'flex-start' }}>
                                        <ListItemIcon sx={{ minWidth: 32, mt: 0.5 }}>
                                            {spec.label.includes('Loading') ? <LocalShippingOutlinedIcon fontSize="small" /> : <BusinessOutlinedIcon fontSize="small" />}
                                        </ListItemIcon>
                                        <ListItemText
                                            primary={spec.label}
                                            secondary={spec.desc}
                                            primaryTypographyProps={{ variant: 'subtitle2', fontWeight: 800 }}
                                            secondaryTypographyProps={{ variant: 'caption', fontWeight: 600 }}
                                        />
                                    </ListItem>
                                ))}
                                <ListItem sx={{ px: 0, alignItems: 'center' }}>
                                    <ListItemIcon sx={{ minWidth: 32 }}>
                                        <VerifiedIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                                    </ListItemIcon>
                                    <ListItemText primary="HTST Compliance" primaryTypographyProps={{ variant: 'subtitle2', fontWeight: 800 }} />
                                </ListItem>
                                <Stack direction="row" spacing={1} sx={{ ml: 4, mt: 0.5 }}>
                                    {institute.compliance.map((c, idx) => (
                                        <Chip key={idx} label={c.label} size="small" variant="outlined" color={c.color} sx={{ fontWeight: 700, borderRadius: 1.5, fontSize: '0.65rem' }} />
                                    ))}
                                </Stack>
                            </List>
                        </Box>
                    </Grid>
                    <Grid size={{ xs: 12, md: 5 }}>
                        {/* Map Embed */}
                        <Box sx={{ height: 250, bgcolor: '#e2e8f0', borderRadius: 3, overflow: 'hidden', mb: 3 }}>
                            <iframe
                                src={institute.mapUrl}
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title={`Map view of ${institute.name}`}
                            />
                        </Box>

                        <Grid container spacing={2} sx={{ mb: 4 }}>
                            <Grid size={{ xs: 6 }}>
                                <Box sx={{ p: 2, bgcolor: '#f0f9ff', borderRadius: 3, border: '1px solid', borderColor: '#bae6fd' }}>
                                    <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 700 }}>Active Routes</Typography>
                                    <Typography variant="h3" sx={{ fontWeight: 800, mt: 0.5, color: '#0369a1' }}>{institute.activeRoutes}</Typography>
                                </Box>
                            </Grid>
                            <Grid size={{ xs: 6 }}>
                                <Box sx={{ p: 2, bgcolor: '#f0fdf4', borderRadius: 3, border: '1px solid', borderColor: '#bbf7d0' }}>
                                    <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 700 }}>Students Served</Typography>
                                    <Typography variant="h3" sx={{ fontWeight: 800, mt: 0.5, color: '#15803d' }}>{institute.studentsServed}</Typography>
                                </Box>
                            </Grid>
                        </Grid>

                        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 800, textTransform: 'uppercase' }}>KEY CONTACTS</Typography>
                            <Typography variant="caption" color="primary" sx={{ fontWeight: 800, cursor: 'pointer' }}>View All</Typography>
                        </Stack>
                        <Stack spacing={2}>
                            {institute.keyContacts.map((contact, idx) => (
                                <Stack key={idx} direction="row" alignItems="center" spacing={1.5} sx={{ p: 1 }}>
                                    <Avatar src={contact.img} sx={{ width: 44, height: 44 }} />
                                    <Box sx={{ flexGrow: 1 }}>
                                        <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>{contact.name}</Typography>
                                        <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600 }}>{contact.role}</Typography>
                                    </Box>
                                    <IconButton size="small" sx={{ border: '1px solid', borderColor: 'divider' }}>
                                        <EmailOutlinedIcon fontSize="small" />
                                    </IconButton>
                                </Stack>
                            ))}
                        </Stack>
                    </Grid>
                </Grid>
                {/* Tabs */}
                {/* // )} */}
                {/* // {tabValue !== 0 && ( */}
                {/* <Box sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Typography color="textSecondary">Additional details for {institute.name} will be here</Typography>
                </Box> */}
                {/* Tabs */}
                {/* // )} */}
            </Box>
        </Box>
    );
};

export default InstituteDetails;
