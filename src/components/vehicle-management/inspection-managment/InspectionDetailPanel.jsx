import PropTypes from 'prop-types';

// material-ui
import { useTheme, alpha } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import LinearProgress from '@mui/material/LinearProgress';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';

// icons
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import CameraAltOutlinedIcon from '@mui/icons-material/CameraAltOutlined';

const InspectionDetailPanel = ({ inspection, onClose }) => {
    const theme = useTheme();

    if (!inspection) return null;

    const renderFindings = (category, title) => {
        const findings = inspection.findings?.[category] || [];
        if (findings.length === 0) return null;

        return (
            <Box sx={{ mb: 3 }}>
                <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.secondary', textTransform: 'uppercase', mb: 2, display: 'block' }}>
                    {title}
                </Typography>
                <Stack spacing={2}>
                    {findings.map((item, idx) => (
                        <Box key={idx} sx={{ p: 2, borderRadius: 2, border: '1px solid', borderColor: item.status === 'Failed' ? alpha(theme.palette.error.main, 0.2) : theme.palette.divider, bgcolor: item.status === 'Failed' ? alpha(theme.palette.error.main, 0.02) : 'transparent' }}>
                            <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: item.value || item.notes ? 1 : 0 }}>
                                <Box>
                                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{item.name}</Typography>
                                    {item.notes && <Typography variant="caption" color="textSecondary">{item.notes}</Typography>}
                                </Box>
                                <Stack direction="row" spacing={1}>
                                    <IconButton size="small" sx={{ color: item.status === 'Passed' ? 'success.main' : 'grey.300', bgcolor: item.status === 'Passed' ? alpha(theme.palette.success.main, 0.1) : 'transparent' }}>
                                        <CheckCircleIcon sx={{ fontSize: 18 }} />
                                    </IconButton>
                                    <IconButton size="small" sx={{ color: item.status === 'Failed' ? 'error.main' : 'grey.300', bgcolor: item.status === 'Failed' ? alpha(theme.palette.error.main, 0.1) : 'transparent' }}>
                                        <CancelIcon sx={{ fontSize: 18 }} />
                                    </IconButton>
                                </Stack>
                            </Stack>

                            {item.status === 'Failed' && (
                                <Box sx={{ mt: 1.5 }}>
                                    <TextField
                                        fullWidth
                                        multiline
                                        rows={2}
                                        placeholder="Describe the defect..."
                                        variant="outlined"
                                        size="small"
                                        sx={{ '& .MuiOutlinedInput-root': { bgcolor: 'white' } }}
                                    />
                                    <Button
                                        startIcon={<CameraAltOutlinedIcon />}
                                        size="small"
                                        sx={{ mt: 1, textTransform: 'none', fontWeight: 600 }}
                                    >
                                        Add Photo
                                    </Button>
                                    {item.photo && (
                                        <Box sx={{ mt: 1, position: 'relative', width: 80, height: 60, borderRadius: 1, overflow: 'hidden', border: '1px solid', borderColor: 'divider' }}>
                                            <img src={item.photo} alt="defect" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        </Box>
                                    )}
                                </Box>
                            )}
                        </Box>
                    ))}
                </Stack>
            </Box>
        );
    };

    return (
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: 'white', borderLeft: '1px solid', borderColor: 'divider' }}>
            <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Stack direction="row" spacing={1.5} alignItems="center">
                        <Typography variant="h4" sx={{ fontWeight: 800 }}>Inspection in Progress</Typography>
                        <Chip
                            label={`${inspection.progress || 0}%`}
                            size="small"
                            color="primary"
                            sx={{ fontWeight: 800, height: 20, fontSize: '0.65rem' }}
                        />
                    </Stack>
                    <IconButton size="small" onClick={onClose}><CloseIcon /></IconButton>
                </Stack>
            </Box>

            <Box sx={{ p: 3, flexGrow: 1, overflowY: 'auto' }}>
                <Stack direction="row" spacing={2} sx={{ mb: 4 }}>
                    <Avatar src={inspection.vehicle?.img} variant="rounded" sx={{ width: 64, height: 48 }} />
                    <Box>
                        <Typography variant="h4" sx={{ fontWeight: 800 }}>{inspection.vehicle?.name}</Typography>
                        <Typography variant="subtitle2" color="textSecondary" sx={{ fontWeight: 600 }}>{inspection.type}</Typography>
                        <Typography variant="caption" color="textSecondary">ID: {inspection.id.split('-')[1]}</Typography>
                    </Box>
                </Stack>

                <LinearProgress
                    variant="determinate"
                    value={inspection.progress || 0}
                    sx={{ height: 6, borderRadius: 3, mb: 4 }}
                />

                {renderFindings('exterior', 'Exterior & Body')}
                {renderFindings('interior', 'Interior & Safety')}
                {renderFindings('engine', 'Engine & Powertrain')}
            </Box>

            <Box sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider', bgcolor: theme.palette.grey[50] }}>
                <Stack direction="row" spacing={2}>
                    <Button fullWidth variant="outlined" sx={{ borderRadius: 2, fontWeight: 700, textTransform: 'none', bgcolor: 'white' }}>
                        Save Draft
                    </Button>
                    <Button fullWidth variant="contained" sx={{ borderRadius: 2, fontWeight: 700, textTransform: 'none' }}>
                        Complete
                    </Button>
                </Stack>
            </Box>
        </Box>
    );
};

InspectionDetailPanel.propTypes = {
    inspection: PropTypes.object,
    onClose: PropTypes.func.isRequired
};

export default InspectionDetailPanel;
