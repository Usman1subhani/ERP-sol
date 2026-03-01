import React from 'react';
import {
    Box,
    Typography,
    Stack,
    IconButton,
    Avatar,
    Chip,
    Button,
    Grid,
    OutlinedInput,
    Select,
    MenuItem,
    FormControl,
    Switch,
    Divider
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import LinkIcon from '@mui/icons-material/Link';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import FileUploadOutlinedIcon from '@mui/icons-material/FileUploadOutlined';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';

const AssistantProfilePanel = ({ assistant, onClose }) => {
    if (!assistant) return null;

    const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

    return (
        <Box sx={{ bgcolor: 'white', borderRadius: 3, border: '1px solid', borderColor: 'divider', overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}>
            {/* Header */}
            {/* <Box sx={{ p: 2.5, bgcolor: '#4f46e5', color: 'white' }}> */}
            <Box sx={{ p: 2.5, bgcolor: 'primary.main', color: 'white' }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>Edit PA Profile</Typography>
                        <Typography variant="caption" sx={{ opacity: 0.8 }}>Last updated: 2 hours ago</Typography>
                    </Box>
                    <Stack direction="row" spacing={1}>
                        <Chip
                            icon={<LinkIcon sx={{ fontSize: '14px !important', color: 'inherit !important' }} />}
                            label="HR Synced"
                            size="small"
                            sx={{ bgcolor: 'rgba(255,255,255,0.1)', color: 'white', fontWeight: 600, border: '1px solid rgba(255,255,255,0.2)' }}
                        />
                        <IconButton size="small" sx={{ color: 'white' }} onClick={onClose}>
                            <CloseIcon fontSize="small" />
                        </IconButton>
                    </Stack>
                </Stack>
            </Box>

            <Box sx={{ px: 3, pb: 2, mt: -3 }}>
                <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar src={assistant.img} sx={{ width: 80, height: 80, border: '4px solid white', borderRadius: 2 }} />
                    <Box sx={{ pt: 3 }}>
                        <Typography variant="h3" sx={{ fontWeight: 800 }}>{assistant.name}</Typography>
                        <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600 }}>
                            Passenger Assistant • <Typography component="span" variant="caption" color="success.main" sx={{ fontWeight: 800 }}>{assistant.status}</Typography>
                        </Typography>
                        <Typography variant="caption" display="block" color="textSecondary">ID: {assistant.id}</Typography>
                    </Box>
                </Stack>
            </Box>

            <Box sx={{ p: 3, overflowY: 'auto', flexGrow: 1 }}>
                <Stack spacing={3}>
                    {/* Contact Info */}
                    <Box>
                        <Typography variant="overline" sx={{ fontWeight: 800, color: 'text.secondary', mb: 1, display: 'block' }}>CONTACT INFO</Typography>
                        <Stack spacing={2}>
                            <Box>
                                <Typography variant="caption" sx={{ fontWeight: 700, mb: 0.5, display: 'block' }}>Email Address</Typography>
                                <OutlinedInput
                                    size="small"
                                    fullWidth
                                    value={assistant.email}
                                    sx={{ bgcolor: '#f8fafc', fontWeight: 600 }}
                                />
                            </Box>
                            <Box>
                                <Typography variant="caption" sx={{ fontWeight: 700, mb: 0.5, display: 'block' }}>Phone Number</Typography>
                                <OutlinedInput
                                    size="small"
                                    fullWidth
                                    value={assistant.phone}
                                    sx={{ bgcolor: '#f8fafc', fontWeight: 600 }}
                                />
                            </Box>
                        </Stack>
                    </Box>

                    {/* Availability */}
                    <Box>
                        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                            <Typography variant="overline" sx={{ fontWeight: 800, color: 'text.secondary' }}>AVAILABILITY</Typography>
                            <Typography variant="caption" color="primary" sx={{ fontWeight: 800, cursor: 'pointer' }}>View Rota</Typography>
                        </Stack>
                        <Stack direction="row" spacing={1} justifyContent="space-between" sx={{ mb: 1.5 }}>
                            {days.map((day, idx) => (
                                <Box key={idx} sx={{ textAlign: 'center' }}>
                                    <Typography variant="caption" sx={{ fontWeight: 700, mb: 0.5, display: 'block', color: 'text.secondary' }}>{day}</Typography>
                                    {assistant.availability[idx] ?
                                        <CheckCircleIcon color="success" sx={{ fontSize: 18 }} /> :
                                        <CancelIcon sx={{ fontSize: 18, color: '#e2e8f0' }} />
                                    }
                                </Box>
                            ))}
                        </Stack>
                        <Stack direction="row" spacing={1} alignItems="center" sx={{ bgcolor: '#f1f5f9', p: 1, borderRadius: 1.5 }}>
                            <AccessTimeIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                            <Typography variant="caption" sx={{ fontWeight: 700 }}>Standard Shift: 08:00 - 17:00</Typography>
                        </Stack>
                    </Box>

                    {/* Documents */}
                    {/* <Box>
                        <Typography variant="overline" sx={{ fontWeight: 800, color: 'text.secondary', mb: 1, display: 'block' }}>DOCUMENTS</Typography>
                        <Stack spacing={1}>
                            {assistant.documents.map((doc, idx) => (
                                <Box
                                    key={idx}
                                    sx={{
                                        p: 1.5,
                                        bgcolor: doc.status === 'Valid' ? '#f0fdf4' : '#fffbeb',
                                        borderRadius: 2,
                                        border: '1px solid',
                                        borderColor: doc.status === 'Valid' ? '#dcfce7' : '#fef3c7',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center'
                                    }}
                                >
                                    <Stack direction="row" spacing={1} alignItems="center">
                                        {doc.status === 'Valid' ? <CheckCircleIcon sx={{ fontSize: 16, color: '#10b981' }} /> : <WarningAmberIcon sx={{ fontSize: 16, color: '#f59e0b' }} />}
                                        <Typography variant="caption" sx={{ fontWeight: 700 }}>{doc.name}</Typography>
                                    </Stack>
                                    <Typography variant="caption" sx={{ fontWeight: 800, color: doc.status === 'Valid' ? '#10b981' : '#f59e0b', fontSize: '0.6rem' }}>
                                        {doc.status === 'Valid' ? 'Valid' : `Exp: ${doc.expDate}`}
                                    </Typography>
                                </Box>
                            ))}
                            <Button
                                fullWidth
                                variant="dashed"
                                startIcon={<FileUploadOutlinedIcon />}
                                sx={{
                                    textTransform: 'none',
                                    color: 'text.secondary',
                                    border: '1px dashed #cbd5e1',
                                    fontWeight: 700,
                                    fontSize: '0.75rem',
                                    '&:hover': { border: '1px dashed #64748b' }
                                }}
                            >
                                Upload New Document
                            </Button>
                        </Stack>
                    </Box> */}

                    {/* Current Assignment */}
                    <Box>
                        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                            <Typography variant="overline" sx={{ fontWeight: 800, color: 'text.secondary' }}>CURRENT ASSIGNMENT</Typography>
                            <Stack direction="row" spacing={1} alignItems="center">
                                <Typography variant="caption" sx={{ fontWeight: 800, color: 'success.main' }}>Assigned</Typography>
                                <Switch size="small" defaultChecked />
                            </Stack>
                        </Stack>
                        <Stack spacing={1.5}>
                            <Box>
                                <Typography variant="caption" sx={{ fontWeight: 700, mb: 0.5, display: 'block' }}>ROUTE SELECTION</Typography>
                                <Select fullWidth size="small" value={0} sx={{ borderRadius: 2, bgcolor: '#f8fafc' }}>
                                    <MenuItem value={0}>{assistant.currentAssignment.route || "Select Route"}</MenuItem>
                                </Select>
                            </Box>
                            <Box>
                                <Typography variant="caption" sx={{ fontWeight: 700, mb: 0.5, display: 'block' }}>ASSIGNED DRIVER</Typography>
                                <Select fullWidth size="small" value={0} sx={{ borderRadius: 2, bgcolor: '#f8fafc' }}>
                                    <MenuItem value={0}>{assistant.currentAssignment.driver || "Select Driver"}</MenuItem>
                                </Select>
                            </Box>
                        </Stack>
                    </Box>
                </Stack>
            </Box>

            <Box sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider' }}>
                <Stack direction="row" spacing={2}>
                    <Button variant="text" fullWidth sx={{ textTransform: 'none', fontWeight: 700, color: 'text.secondary' }} onClick={onClose}>Cancel</Button>
                    <Button variant="contained" fullWidth sx={{ textTransform: 'none', fontWeight: 700, bgcolor: 'primary.main', }}>Save Profile</Button>
                </Stack>
            </Box>
        </Box>
    );
};

export default AssistantProfilePanel;
