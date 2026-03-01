import PropTypes from 'prop-types';

// material-ui
import { useTheme } from '@mui/material/styles';
import { Stack, Typography, Box, Paper, Button } from '@mui/material';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';

// ==============================|| NOTIFICATIONS ||============================== //

export default function Notifications({ data }) {
    const theme = useTheme();

    return (
        <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid', borderColor: 'divider', height: '100%' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="caption" color="text.secondary" fontWeight="bold" sx={{ display: 'block', textTransform: 'uppercase' }}>
                    Notifications
                </Typography>
                <Button size="small" variant="text" color="primary">
                    Clear All
                </Button>
            </Stack>

            <Stack spacing={2}>
                {data.map((item, index) => (
                    <Stack key={index} direction="row" spacing={1.5} alignItems="flex-start">
                        <FiberManualRecordIcon
                            sx={{
                                fontSize: 12,
                                mt: 0.5,
                                color: item.isUnread ? theme.palette.error.main : theme.palette.grey[400]
                            }}
                        />
                        <Box>
                            <Typography variant="body2" sx={{ lineHeight: 1.5 }}>
                                {item.message}
                            </Typography>
                            <Typography variant="caption" color="textSecondary">
                                {item.time}
                            </Typography>
                        </Box>
                    </Stack>
                ))}
            </Stack>
        </Paper>
    );
}

Notifications.propTypes = {
    data: PropTypes.array
};
