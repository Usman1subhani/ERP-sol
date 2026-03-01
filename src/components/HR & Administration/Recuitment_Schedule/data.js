
// Assets
import WorkIcon from '@mui/icons-material/Work';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';

// ==============================|| RECRUITMENT - DATA ||============================== //

export const recruitmentStats = [
    {
        title: 'Active Job Openings',
        primaryValue: '12',
        secondaryValue: '+2 new this week',
        iconPrimary: WorkIcon,
        color: '#2962ff',
        footerType: 'trend',
        trendValue: '',
        trendDirection: 'up' // visual only
    },
    {
        title: 'Total Candidates',
        primaryValue: '45',
        secondaryValue: '+15% vs last month',
        iconPrimary: PeopleAltIcon,
        color: '#7b1fa2', // Purple
        footerType: 'trend',
        trendValue: '',
        trendDirection: 'up'
    },
    {
        title: 'Offers Sent',
        primaryValue: '8',
        secondaryValue: 'Pending acceptance',
        iconPrimary: AssignmentTurnedInIcon,
        color: '#00c853', // Green
        footerType: 'trend',
        trendValue: '',
        trendDirection: 'flat'
    }
];

export const calendarEvents = [
    {
        id: 1,
        date: '2026-01-13',
        time: '10:00 AM',
        title: 'Interview with Usman',
        subtitle: 'Senior Software Engineer • Room 302',
        avatars: ['/assets/images/users/avatar-1.png', '/assets/images/users/avatar-2.png'],
        type: 'Interview',
        color: 'primary'
    },
    {
        id: 2,
        date: '2026-01-13',
        time: '02:00 PM',
        title: 'Visa Expiry: Sarah Smith',
        subtitle: 'Contract Renewal Deadline',
        type: 'Action Required',
        color: 'warning'
    },
    {
        id: 3,
        date: '2026-01-15',
        time: '04:30 PM',
        title: 'Hiring Sync Meeting',
        subtitle: 'HR Team Weekly Sync',
        type: 'Internal',
        color: 'secondary'
    },
    {
        id: 4,
        date: '2026-01-20',
        time: '09:00 AM',
        title: 'Onboarding: Alice Freeman',
        subtitle: 'First Day Orientation',
        type: 'Onboarding',
        color: 'success'
    },
    {
        id: 5,
        date: '2026-01-05',
        time: '11:00 AM',
        title: 'Design Team Interview',
        subtitle: 'Portfolio Review',
        avatars: ['/assets/images/users/avatar-3.png'],
        type: 'Interview',
        color: 'primary'
    },
    {
        id: 6,
        date: '2026-01-08',
        time: '03:00 PM',
        title: 'Client Call',
        subtitle: 'Project Kickoff',
        type: 'Meeting',
        color: 'info'
    },
    {
        id: 7,
        date: '2026-01-25',
        time: '10:00 AM',
        title: 'Frontend Dev Interview',
        subtitle: 'Technical Round',
        avatars: ['/assets/images/users/avatar-4.png'],
        type: 'Interview',
        color: 'primary'
    },
    {
        id: 8,
        date: '2026-01-28',
        time: '01:00 PM',
        title: 'Marketing Strategy',
        subtitle: 'Q1 Planning',
        type: 'Internal',
        color: 'secondary'
    },
    {
        id: 9,
        date: '2026-01-28',
        time: '04:00 PM',
        title: 'Town Hall',
        subtitle: 'All Hands Meeting',
        type: 'Internal',
        color: 'secondary'
    }
];

export const candidatePipeline = [
    { label: 'Applied', value: 24, color: 'primary.main' },
    { label: 'Screening', value: 12, color: 'primary.dark' },
    { label: 'Interview', value: 5, color: 'secondary.main' },
    { label: 'Offer', value: 2, color: 'success.main' }
];

export const recentCandidates = [
    {
        id: 1,
        name: 'Alice Freeman',
        role: 'Designer',
        stage: 'Interview',
        avatar: 'assets/images/users/avatar-3.png'
    },
    {
        id: 2,
        name: 'Bob Smith',
        role: 'Dev',
        stage: 'Screening',
        avatar: 'assets/images/users/avatar-4.png'
    },
    {
        id: 3,
        name: 'Charlie Davis',
        role: 'HR',
        stage: 'Applied',
        avatar: 'assets/images/users/avatar-5.png'
    }
];

export const activeJobs = [
    {
        id: 1,
        title: 'Sr. Product Designer',
        type: 'Full time • Remote',
        department: 'Design',
        vacancies: 2,
        status: 'Active'
    },
    {
        id: 2,
        title: 'Frontend Developer',
        type: 'Full time • New York',
        department: 'Engineering',
        vacancies: 4,
        status: 'Active'
    },
    {
        id: 3,
        title: 'Marketing Manager',
        type: 'Contract • London',
        department: 'Marketing',
        vacancies: 1,
        status: 'Paused'
    }
];

export const notifications = [
    {
        id: 1,
        title: 'Document Expiry',
        message: 'Passport expiry for Aasfan in 3 days.',
        action: 'Take Action',
        type: 'error'
    },
    {
        id: 2,
        title: 'Upcoming Interview',
        message: 'Panel interview for Sr. Dev role starts in 15 mins.',
        action: 'Join Meeting',
        type: 'info'
    }
];

export const candidates = [
    { id: '1', name: 'John Doe', email: 'john@example.com', job: 'Senior Developer' },
    { id: '2', name: 'Jane Smith', email: 'jane@example.com', job: 'UI/UX Designer' },
    { id: '3', name: 'Robert Brown', email: 'robert@example.com', job: 'Project Manager' },
    { id: '4', name: 'Emily Davis', email: 'emily@example.com', job: 'Senior Developer' },
    { id: '5', name: 'Michael Wilson', email: 'michael@example.com', job: 'QA Engineer' }
];

export const jobs = [
    { id: 'job1', title: 'Senior Developer' },
    { id: 'job2', title: 'UI/UX Designer' },
    { id: 'job3', title: 'Project Manager' },
    { id: 'job4', title: 'QA Engineer' },
    { id: 'job5', title: 'Marketing Specialist' }
];
