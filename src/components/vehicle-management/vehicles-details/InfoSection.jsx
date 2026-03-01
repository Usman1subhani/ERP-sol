import PropTypes from 'prop-types';

// material-ui
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import EditTwoToneIcon from '@mui/icons-material/EditTwoTone';
import Stack from '@mui/material/Stack';
import LinearProgress from '@mui/material/LinearProgress';
import Chip from '@mui/material/Chip';

const InfoSection = ({ title, icon: Icon, data, columns = 3 }) => {
    const theme = useTheme();

    // Determine grid size based on columns prop
    const gridSize = columns === 3 ? { xs: 12, sm: 4 } : { xs: 12, sm: 6 };

    return (
        <Card sx={{ mb: 3, borderRadius: 3, border: '1px solid', borderColor: theme.palette.divider, boxShadow: 'none' }}>
            <CardContent sx={{ p: 3 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                        <Box sx={{ p: 0.8, borderRadius: 1.5, bgcolor: theme.palette.primary.light + '20', color: theme.palette.primary.main, display: 'flex' }}>
                            {Icon && <Icon fontSize="small" />}
                        </Box>
                        <Typography variant="h4" sx={{ fontWeight: 700, fontSize: '1.1rem' }}>{title}</Typography>
                    </Stack>
                    <IconButton size="small" sx={{ color: theme.palette.grey[400], '&:hover': { color: theme.palette.primary.main, bgcolor: theme.palette.primary.light + '20' } }}>
                        <EditTwoToneIcon fontSize="small" />
                    </IconButton>
                </Stack>

                <Grid container spacing={columns === 3 ? 4 : 3}>
                    {Object.entries(data).filter(([key]) => key !== 'daysLeft').map(([label, value]) => {
                        const isFuelType = label.toLowerCase() === 'fueltype';
                        const isOwnership = label.toLowerCase() === 'licenseplate';
                        const isColor = label.toLowerCase() === 'color';

                        return (
                            <Grid item size={gridSize} key={label}>
                                <Typography variant="caption" sx={{ color: theme.palette.text.secondary, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', display: 'block', mb: 1 }}>
                                    {label.replace(/([A-Z])/g, ' $1')}
                                </Typography>
                                {isFuelType ? (
                                    <Chip
                                        label={value}
                                        size="small"
                                        sx={{
                                            bgcolor: '#f0fdf4',
                                            color: '#166534',
                                            fontWeight: 700,
                                            borderRadius: 1,
                                            height: 24,
                                            '& .MuiChip-label': { px: 1 }
                                        }}
                                    />
                                ) : isOwnership ? (
                                    <Box sx={{ display: 'inline-flex', alignItems: 'center', bgcolor: theme.palette.grey[50], px: 1.5, py: 0.5, borderRadius: 1.5, border: '1px solid', borderColor: theme.palette.divider }}>
                                        <Typography variant="body2" sx={{ fontWeight: 800, color: theme.palette.text.primary }}>{value}</Typography>
                                    </Box>
                                ) : isColor ? (
                                    <Stack direction="row" spacing={1} alignItems="center">
                                        <Box sx={{ width: 12, height: 12, borderRadius: '50%', border: '1px solid', borderColor: 'divider', bgcolor: value.includes('White') ? '#fff' : value.includes('Silver') ? '#c0c0c0' : theme.palette.grey[300] }} />
                                        <Typography variant="body1" sx={{ fontWeight: 600, color: theme.palette.text.primary }}>{value}</Typography>
                                    </Stack>
                                ) : (
                                    <Typography variant="body1" sx={{ fontWeight: 600, color: theme.palette.text.primary }}>
                                        {value || 'N/A'}
                                    </Typography>
                                )}
                            </Grid>
                        );
                    })}
                </Grid>

                {/* Progress bar for Warranty if exists */}
                {data.warrantyStatus && data.daysLeft !== undefined && (
                    <Box sx={{ mt: 4, p: 2, bgcolor: theme.palette.primary.light + '10', borderRadius: 2 }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.5 }}>
                            <Box>
                                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.2 }}>Warranty Status</Typography>
                                <Typography variant="caption" color="textSecondary">Standard Factory Warranty (3 Year / 36,000 Miles)</Typography>
                            </Box>
                            <Typography variant="subtitle2" color="primary" sx={{ fontWeight: 700 }}>{data.daysLeft} Days Left</Typography>
                        </Stack>
                        <LinearProgress
                            variant="determinate"
                            value={data.daysLeft > 365 ? 100 : (data.daysLeft / 365) * 100}
                            sx={{ height: 8, borderRadius: 4, bgcolor: theme.palette.grey[200], '& .MuiLinearProgress-bar': { borderRadius: 4 } }}
                        />
                    </Box>
                )}
            </CardContent>
        </Card>
    );
};

InfoSection.propTypes = {
    title: PropTypes.string.isRequired,
    icon: PropTypes.elementType,
    data: PropTypes.object.isRequired,
    columns: PropTypes.number
};

export default InfoSection;
