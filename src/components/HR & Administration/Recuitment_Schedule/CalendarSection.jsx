import { useState } from 'react';
import dayjs from 'dayjs';

// material-ui
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import ButtonGroup from '@mui/material/ButtonGroup';
import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';
import Chip from '@mui/material/Chip';
import Badge from '@mui/material/Badge';

// date-pickers
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { PickersDay } from '@mui/x-date-pickers/PickersDay';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';
import { DayCalendarSkeleton } from '@mui/x-date-pickers/DayCalendarSkeleton';

// icons
import AddIcon from '@mui/icons-material/Add';

// project imports
import { calendarEvents } from './data';

// ==============================|| CUSTOM SERVER DAY ||============================== //

function ServerDay(props) {
    const { highlightedDays = [], day, outsideCurrentMonth, ...other } = props;

    const isSelected = !props.outsideCurrentMonth && highlightedDays.indexOf(props.day.date()) >= 0;

    return (
        <Badge
            key={props.day.toString()}
            overlap="circular"
            badgeContent={isSelected ? ' ' : undefined} // Space for small dot
            variant="dot"
            color="secondary" // Can be dynamic based on event type if passed
            sx={{
                '& .MuiBadge-badge': {
                    backgroundColor: (theme) => isSelected ? theme.palette.secondary.main : undefined,
                    // Position tweak if needed
                }
            }}
        >
            <PickersDay {...other} outsideCurrentMonth={outsideCurrentMonth} day={day} />
        </Badge>
    );
}

// ==============================|| EVENT ITEM COMPONENT ||============================== //

const EventItem = ({ event }) => {
    const theme = useTheme();

    return (
        <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
            <Typography variant="body2" sx={{ minWidth: 60, fontWeight: 500, pt: 0.5 }}>
                {event.time}
            </Typography>
            <Box sx={{
                flexGrow: 1,
                borderLeft: `3px solid ${event.color === 'warning' ? theme.palette.warning.main : event.color === 'success' ? theme.palette.success.main : event.color === 'info' ? theme.palette.info.main : event.color === 'secondary' ? theme.palette.secondary.main : theme.palette.primary.main}`,
                pl: 2
            }}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                    <Box>
                        <Typography variant="subtitle1" fontWeight="bold">{event.title}</Typography>
                        <Typography variant="caption" color="textSecondary" sx={{ display: 'block', mb: 1 }}>{event.subtitle}</Typography>
                        {event.avatars && (
                            <AvatarGroup max={3} sx={{ justifyContent: 'flex-start' }}>
                                {event.avatars.map((src, idx) => (
                                    <Avatar key={idx} src={src} sx={{ width: 24, height: 24 }} />
                                ))}
                            </AvatarGroup>
                        )}
                        {event.type === 'Action Required' && (
                            <Typography variant="caption" sx={{ color: 'warning.main', fontWeight: 600 }}>Review Documents</Typography>
                        )}
                    </Box>
                    <Chip
                        label={event.type}
                        size="small"
                        color={event.color}
                        variant={event.type === 'Interview' ? 'outlined' : 'filled'}
                        sx={{
                            height: 20,
                            fontSize: '0.625rem',
                            fontWeight: 600
                        }}
                    />
                </Stack>
            </Box>
        </Stack>
    );
};

// ==============================|| CALENDAR SECTION ||============================== //

const CalendarSection = () => {
    // Default to today (Simulated as Jan 13, 2026 based on data, or real today)
    // Using real default today
    const [value, setValue] = useState(dayjs('2026-01-13'));
    const [isLoading, setIsLoading] = useState(false);

    // Extract ALL event dates as YYYY-MM-DD strings for correct badge display
    const highlightedDays = calendarEvents.map(event => event.date);

    const handleMonthChange = (date) => {
        setIsLoading(true);
        // Simulate API fetch delay
        setTimeout(() => {
            setIsLoading(false);
            // In real app, fetch events for new month here
        }, 500);
    };

    // Filter events for the selected date
    const selectedDateEvents = calendarEvents.filter((event) =>
        dayjs(event.date).isSame(value, 'day')
    );

    return (
        <Card sx={{ p: 3, height: '100%', border: '1px solid', borderColor: 'divider' }}>
            {/* Header */}
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                <Typography variant="h4">Calendar</Typography>
                {/* <ButtonGroup variant="outlined" size="small">
                    <Button variant="contained">Month</Button>
                    <Button>Week</Button>
                    <Button>Day</Button>
                </ButtonGroup> */}
            </Stack>

            <Grid container spacing={3}>
                {/* Left: Calendar Component */}
                <Grid size={{ xs: 12, md: 5, lg: 5 }}>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DateCalendar
                            defaultValue={dayjs('2026-01-13')}
                            value={value}
                            loading={isLoading}
                            onMonthChange={handleMonthChange}
                            onChange={(newValue) => setValue(newValue)}
                            renderLoading={() => <DayCalendarSkeleton />}
                            slots={{
                                day: ServerDay,
                            }}
                            slotProps={{
                                day: {
                                    highlightedDays,
                                },
                            }}
                            sx={{
                                width: '100%',
                                '& .MuiPickersDay-root': {
                                    width: 36,
                                    height: 36,
                                    fontSize: '0.875rem',
                                }
                            }}
                        />
                    </LocalizationProvider>

                    {/* Legend key */}
                    <Box sx={{ mt: 2, px: 2 }}>
                        <Typography variant="caption" sx={{ fontWeight: 700, mb: 1, display: 'block' }}>KEY</Typography>
                        <Stack spacing={1}>
                            <Stack direction="row" spacing={1} alignItems="center">
                                <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'primary.main' }} />
                                <Typography variant="caption">Interviews</Typography>
                            </Stack>
                            <Stack direction="row" spacing={1} alignItems="center">
                                <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'secondary.main' }} />
                                <Typography variant="caption">Events</Typography>
                            </Stack>
                            <Stack direction="row" spacing={1} alignItems="center">
                                <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'warning.main' }} />
                                <Typography variant="caption">Deadlines</Typography>
                            </Stack>
                        </Stack>
                    </Box>
                </Grid>

                {/* Right: Events List */}
                <Grid size={{ xs: 12, md: 7, lg: 7 }}>
                    <Box sx={{ pl: { md: 3 }, borderLeft: { md: '1px solid' }, borderColor: 'divider', height: '100%' }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                            <Typography variant="subtitle1" fontWeight="bold">
                                {value.format('MMMM D, YYYY')}
                            </Typography>
                            {/* <Button startIcon={<AddIcon />} size="small" sx={{ fontWeight: 600 }}>
                                Add Event
                            </Button> */}
                        </Stack>

                        {selectedDateEvents.length > 0 ? (
                            selectedDateEvents.map(event => (
                                <EventItem key={event.id} event={event} />
                            ))
                        ) : (
                            <Box sx={{ py: 4, textAlign: 'center' }}>
                                <Typography color="textSecondary">No events scheduled for this day.</Typography>
                            </Box>
                        )}
                    </Box>
                </Grid>
            </Grid>
        </Card>
    );
};

export default CalendarSection;
