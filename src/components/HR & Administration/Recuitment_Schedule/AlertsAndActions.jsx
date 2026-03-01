import { useState } from 'react';
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

// icons
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import VideocamIcon from '@mui/icons-material/Videocam';
import AddIcon from '@mui/icons-material/Add';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';

// project imports
import { notifications } from './data';
import ScheduleInterviewModal from './ScheduleInterviewModal';

const AlertItem = ({ notification }) => {
    const isError = notification.type === 'error';
    return (
        <Box sx={{
            p: 2,
            borderRadius: 2,
            bgcolor: isError ? '#FFF5F5' : '#E3F2FD',
            border: '1px solid',
            borderColor: isError ? '#FED7D7' : '#BBDEFB',
            mb: 2
        }}>
            <Stack direction="row" spacing={1.5}>
                {isError ? <WarningAmberIcon color="error" /> : <VideocamIcon color="primary" />}
                <Box>
                    <Typography variant="subtitle2" fontWeight="bold" color={isError ? 'error.main' : 'primary.main'}>
                        {notification.title}
                    </Typography>
                    <Typography variant="caption" color="textSecondary" sx={{ display: 'block', mt: 0.5, mb: 1 }}>
                        {notification.message}
                    </Typography>
                    <Typography variant="caption" fontWeight="bold" color={isError ? 'error.dark' : 'primary.dark'} sx={{ cursor: 'pointer' }}>
                        {notification.action}
                    </Typography>
                </Box>
            </Stack>
        </Box>
    );
};

const AlertsAndActions = () => {
    const [interviewModalOpen, setInterviewModalOpen] = useState(false);

    return (
        <Stack spacing={3} sx={{ height: '100%' }}>
            {/* Alerts Section */}
            <Card sx={{ p: 3, border: '1px solid', borderColor: 'divider' }}>
                <Typography variant="h4" sx={{ mb: 2 }}>Alerts & Notifications</Typography>
                {notifications.map(note => (
                    <AlertItem key={note.id} notification={note} />
                ))}
            </Card>

            {/* Quick Actions Section */}
            <Box>
                <Typography variant="subtitle2" color="textSecondary" fontWeight="bold" sx={{ mb: 2, textTransform: 'uppercase' }}>
                    QUICK ACTIONS
                </Typography>
                <Stack spacing={2}>
                    <Button
                        variant="outlined"
                        startIcon={<AddIcon />}
                        fullWidth
                        sx={{
                            justifyContent: 'flex-start',
                            py: 1.5,
                            bgcolor: 'white',
                            fontWeight: 600,
                            color: 'text.primary',
                            borderColor: 'divider'
                        }}
                    >
                        Post New Job
                    </Button>
                    <Button
                        variant="outlined"
                        startIcon={<CalendarMonthIcon />}
                        fullWidth
                        onClick={() => setInterviewModalOpen(true)}
                        sx={{
                            justifyContent: 'flex-start',
                            py: 1.5,
                            bgcolor: 'white',
                            fontWeight: 600,
                            color: 'text.primary',
                            borderColor: 'divider'
                        }}
                    >
                        Schedule Interview
                    </Button>
                </Stack>
            </Box>

            {/* Interview Modal */}
            <ScheduleInterviewModal open={interviewModalOpen} handleClose={() => setInterviewModalOpen(false)} />
        </Stack>
    );
};

export default AlertsAndActions;
