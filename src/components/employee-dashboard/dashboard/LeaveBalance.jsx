import PropTypes from 'prop-types';

// material-ui
import { useTheme } from '@mui/material/styles';
import { Box, Typography, Stack, LinearProgress, Button } from '@mui/material';

// project imports
import MainCard from 'components/cards/MainCard';

// ==============================|| LEAVE BALANCE ||============================== //

export default function LeaveBalance({ data }) {
    const theme = useTheme();

    return (
        <MainCard
            // title="Leave Balance"
            // secondary={
            //     <Button size="small" variant="text" color="primary">
            //         Details
            //     </Button>
            // }
            contentSX={{ p: 2.25 }}
        >
            <Stack spacing={2}>
                {data.map((item, index) => (
                    <Box key={index}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.5 }}>
                            <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                {item.type}
                            </Typography>
                            <Typography variant="caption" color="textSecondary">
                                {item.used} / {item.total} Days
                            </Typography>
                        </Stack>
                        <LinearProgress
                            variant="determinate"
                            value={(item.used / item.total) * 100}
                            sx={{
                                height: 8,
                                borderRadius: 5,
                                bgcolor: theme.palette.grey[200],
                                '& .MuiLinearProgress-bar': {
                                    borderRadius: 5,
                                    backgroundColor: item.color
                                }
                            }}
                        />
                    </Box>
                ))}
            </Stack>
        </MainCard>
    );
}

LeaveBalance.propTypes = {
    data: PropTypes.array
};
