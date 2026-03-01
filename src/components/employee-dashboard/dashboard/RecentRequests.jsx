import PropTypes from 'prop-types';

// material-ui
import { useTheme } from '@mui/material/styles';
import { Stack, Typography, Box, Chip, Paper, Button } from '@mui/material';
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import FlightIcon from '@mui/icons-material/Flight';

// ==============================|| RECENT REQUESTS ||============================== //

export default function RecentRequests({ data }) {
    const theme = useTheme();

    return (
        <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid', borderColor: 'divider', height: '100%' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="caption" color="text.secondary" fontWeight="bold" sx={{ display: 'block', textTransform: 'uppercase' }}>
                    Recent Requests
                </Typography>
                {/* <Button size="small" variant="text" color="primary">
                    View History
                </Button> */}
            </Stack>

            <Stack spacing={0}>
                {data.map((item, index) => (
                    <Box
                        key={index}
                        sx={{
                            p: 2,
                            borderBottom: index !== data.length - 1 ? '1px solid' : 'none',
                            borderColor: 'divider',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between'
                        }}
                    >
                        <Stack direction="row" spacing={2} alignItems="center">
                            <Box
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    width: 40,
                                    height: 40,
                                    borderRadius: '50%',
                                    bgcolor: item.id === 1 ? theme.palette.primary.light : theme.palette.success.light,
                                    color: item.id === 1 ? theme.palette.primary.dark : theme.palette.success.dark
                                }}
                            >
                                {item.id === 1 ? <BusinessCenterIcon fontSize="small" /> : <FlightIcon fontSize="small" />}
                            </Box>
                            <Box>
                                <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                                    {item.title}
                                </Typography>
                                <Typography variant="caption" color="textSecondary">
                                    {item.subtitle}
                                </Typography>
                            </Box>
                        </Stack>
                        <Chip
                            label={item.status}
                            size="small"
                            sx={{
                                bgcolor: item.status === 'Pending' ? theme.palette.warning.light : theme.palette.success.light,
                                color: item.status === 'Pending' ? theme.palette.warning.dark : theme.palette.success.dark,
                                borderRadius: '4px'
                            }}
                        />
                    </Box>
                ))}
            </Stack>
        </Paper>
    );
}

RecentRequests.propTypes = {
    data: PropTypes.array
};
