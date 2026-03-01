// Assets
import DirectionsRunIcon from '@mui/icons-material/DirectionsRun';
import AssignmentIcon from '@mui/icons-material/Assignment';
import AssignmentLateIcon from '@mui/icons-material/AssignmentLate';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';

// ==============================|| EMPLOYEE DASHBOARD - DATA ||============================== //

export const reportCardData = [
    {
        title: 'ATTENDANCE',
        primaryValue: 'Clocked In',
        secondaryValue: 'Worked: 5h 32m',
        iconPrimary: DirectionsRunIcon,
        color: '#00c853', // Green
        footerType: 'tag',
        tagLabel: 'On Time'
    },
    {
        title: 'TASKS DUE TODAY',
        primaryValue: '4 Tasks',
        secondaryValue: '11 High Priority',
        iconPrimary: AssignmentIcon,
        color: '#2196f3', // Blue
        footerType: 'tag', // Using tag for consistency or can use text
        tagLabel: 'Updated Just Now'
    },
    {
        title: 'PENDING REQUESTS',
        primaryValue: '2 Requests',
        secondaryValue: 'Awaiting approval',
        iconPrimary: AssignmentLateIcon,
        color: '#ff9800', // Orange
        footerType: 'tag',
        tagLabel: 'Action Required'
    },
    // {
    //     title: 'KPI SCORE',
    //     primaryValue: '85/100',
    //     iconPrimary: EmojiEventsIcon,
    //     color: '#673ab7', // Deep Purple
    //     footerType: 'progress',
    //     progressValue: 85,
    //     progressLabel: 'Excellent',
    //     progressSecondaryLabel: 'Top 10%'
    // }
];

export const myTasksData = [
    {
        id: 1,
        name: 'Q3 Financial Report Analysis',
        dueDate: 'Today, 5:00 PM',
        priority: 'High',
        status: 'In Progress',
        statusColor: 'warning' // Bootstrap/MUI color name
    },
    {
        id: 2,
        name: 'Client Onboarding Documentation',
        dueDate: 'Tomorrow',
        priority: 'Medium',
        status: 'Pending',
        statusColor: 'default'
    },
    {
        id: 3,
        name: 'Team Weekly Sync',
        dueDate: 'Oct 26',
        priority: 'Low',
        status: 'Pending',
        statusColor: 'default'
    }
];

export const leaveBalanceData = [
    { type: 'Casual Leave', used: 8, total: 12, color: '#00c853' },
    { type: 'Sick Leave', used: 9, total: 10, color: '#ff9800' },
    { type: 'Earned Leave', used: 15, total: 20, color: '#2962ff' }
];

export const recentRequestsData = [
    {
        id: 1,
        title: 'Sick Leave Request',
        subtitle: 'Applied on Oct 22',
        status: 'Pending',
        statusColor: 'warning',
        iconColor: '#2196f3' // Blue icon bg
    },
    {
        id: 2,
        title: 'Vacation (5 Days)',
        subtitle: 'Applied on Oct 10',
        status: 'Approved',
        statusColor: 'success',
        iconColor: '#00c853' // Green icon bg
    }
];

export const notificationsData = [
    {
        id: 1,
        message: 'You have a missing punch for Oct 20.',
        time: '2 hours ago',
        isUnread: true
    },
    {
        id: 2,
        message: 'New task assigned: Client QBR Deck',
        time: '5 hours ago',
        isUnread: true
    },
    {
        id: 3,
        message: 'Your leave request for Nov 1-3 was approved.',
        time: 'Yesterday',
        isUnread: false
    }
];
