import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

// material-ui
import { useTheme } from '@mui/material/styles';
import { Stack, Typography, Button, Box, IconButton, TextField } from '@mui/material';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';

// third-party
import { format, endOfMonth, differenceInDays, addDays, subDays } from 'date-fns';

// ==============================|| TIMESHEET HEADER ||============================== //

export default function TimesheetHeader() {
    const theme = useTheme();
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [deadlineText, setDeadlineText] = useState('');

    useEffect(() => {
        const monthEnd = endOfMonth(selectedDate);
        const daysLeft = differenceInDays(monthEnd, selectedDate);

        let text = '';
        if (daysLeft === 0) {
            text = 'Today Month Ends!';
        } else if (daysLeft < 0) {
            text = 'Deadline passed';
        } else {
            text = `${format(monthEnd, 'MMM d, yyyy')} (${daysLeft} Days left)`;
        }
        setDeadlineText(text);
    }, [selectedDate]);

    const handleDateChange = (event) => {
        setSelectedDate(new Date(event.target.value));
    };

    const handlePrevDay = () => setSelectedDate(prev => subDays(prev, 1));
    const handleNextDay = () => setSelectedDate(prev => addDays(prev, 1));

    return (
        <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems="center" spacing={2} sx={{ mb: 3 }}>
            {/* Date Selector */}
            <Stack direction="row" alignItems="center" spacing={2} sx={{ bgcolor: 'background.paper', p: 1, borderRadius: 2 }}>
                <IconButton size="small" onClick={handlePrevDay}>
                    <NavigateBeforeIcon />
                </IconButton>
                <Stack direction="row" alignItems="center" spacing={1}>
                    <TextField
                        type="date"
                        variant="standard"
                        size="small"
                        value={format(selectedDate, 'yyyy-MM-dd')}
                        onChange={handleDateChange}
                        sx={{
                            '& .MuiInputBase-input': {
                                fontWeight: 'bold',
                                fontSize: '1rem',
                                padding: '4px 0'
                            },
                            '& .MuiInput-underline:before': { borderBottom: 'none' },
                            '& .MuiInput-underline:after': { borderBottom: 'none' },
                            '& .MuiInput-underline:hover:not(.Mui-disabled):before': { borderBottom: 'none' }
                        }}
                    />
                </Stack>
                <IconButton size="small" onClick={handleNextDay}>
                    <NavigateNextIcon />
                </IconButton>
                <Button variant="outlined" size="small" sx={{ ml: 2 }} onClick={() => setSelectedDate(new Date())}>
                    Current Week
                </Button>
            </Stack>

            {/* Actions */}
            <Stack direction={{ xs: 'column', sm: 'row' }} alignItems="center" spacing={2}>
                <Box textAlign={{ xs: 'center', sm: 'right' }}>
                    <Typography variant="caption" display="block" color="text.secondary">
                        Month Ending
                    </Typography>
                    <Typography variant="caption" color="error" fontWeight="bold">
                        {deadlineText}
                    </Typography>
                </Box>
            </Stack>
        </Stack>
    );
}
