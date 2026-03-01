import AccessTimeIcon from '@mui/icons-material/AccessTime';
import TimerIcon from '@mui/icons-material/Timer';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import PendingActionsIcon from '@mui/icons-material/PendingActions';

// ==============================|| TIMESHEET - DATA ||============================== //

export const timesheetSummaryData = [
    {
        title: 'WEEKLY',
        primaryValue: '32h 45m',
        secondaryValue: 'Total Hours Worked',
        iconPrimary: AccessTimeIcon,
        color: '#2962ff',
        footerType: 'progress',
        progressValue: 75,
        progressLabel: '',
        progressSecondaryLabel: ''
    },
    {
        title: '+2h 15m',
        primaryValue: '4h 30m',
        secondaryValue: 'Overtime accrued',
        iconPrimary: TimerIcon,
        color: '#ff6d00',
        footerType: 'progress',
        progressValue: 30,
        progressLabel: '',
        progressSecondaryLabel: ''
    },
    {
        title: '',
        primaryValue: '4 / 5',
        secondaryValue: 'Days Present',
        iconPrimary: CalendarTodayIcon,
        color: '#00c853',
        footerType: 'progress',
        progressValue: 80,
        progressLabel: '',
        progressSecondaryLabel: ''
    },
];
