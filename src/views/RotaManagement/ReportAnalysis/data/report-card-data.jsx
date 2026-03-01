// assets
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import BeachAccessOutlinedIcon from '@mui/icons-material/BeachAccessOutlined';
import PersonAddAlt1OutlinedIcon from '@mui/icons-material/PersonAddAlt1Outlined';
import HistoryOutlinedIcon from '@mui/icons-material/HistoryOutlined';

export const reportCardData = [
    {
        title: "Today's Active Shifts",
        primaryValue: '18',
        secondaryValue: '/ 22',
        color: '#0D6EFD', // Blue
        iconPrimary: AccessTimeIcon,
        footerType: 'progress',
        progressValue: 81,
        progressLabel: '81% Filled',
        progressSecondaryLabel: '4 Open'
    },
    {
        title: 'Employees On Leave',
        primaryValue: '4',
        secondaryValue: 'Today',
        color: '#FD7E14', // Orange
        iconPrimary: BeachAccessOutlinedIcon,
        footerType: 'tag',
        tagLabel: '2 Returning tomorrow'
    },
    {
        title: 'Open Shifts',
        primaryValue: '3',
        secondaryValue: 'Unassigned',
        color: '#DC3545', // Red
        iconPrimary: PersonAddAlt1OutlinedIcon,
        footerType: 'tag',
        tagLabel: 'Urgent attention needed'
    },
    {
        title: 'Overtime Pending',
        primaryValue: '4',
        secondaryValue: 'Requests',
        color: '#6C757D', // Grey
        iconPrimary: HistoryOutlinedIcon,
        footerType: 'tag',
        tagLabel: 'Avg wait: 2h'
    }
];
