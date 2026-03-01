import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import HourglassEmptyOutlinedIcon from '@mui/icons-material/HourglassEmptyOutlined';

export const jobStats = [
    {
        title: 'Active Jobs',
        primaryValue: '24',
        secondaryValue: '',
        color: '#2563eb', // Blue
        iconPrimary: WorkOutlineIcon,
        footerType: 'tag',
        tagLabel: '+2 this month'
    },
    {
        title: 'Total Applicants',
        primaryValue: '845',
        secondaryValue: '',
        color: '#9333ea', // Purple
        iconPrimary: PeopleAltOutlinedIcon,
        footerType: 'tag',
        tagLabel: '+15% vs last month'
    },
    {
        title: 'Expiring Soon',
        primaryValue: '5',
        secondaryValue: '',
        color: '#ea580c', // Orange
        iconPrimary: HourglassEmptyOutlinedIcon,
        footerType: 'tag',
        tagLabel: 'Action needed'
    }
];

export const JOBS_DATA = [
    {
        id: '#JOB-2023-001',
        title: 'Senior UX Designer',
        department: 'Design',
        location: 'Remote',
        type: 'Full-time',
        openings: 1,
        hiringManager: {
            name: 'Michael C.',
            img: 'https://mui.com/static/images/avatar/1.jpg'
        },
        applicants: [
            'https://mui.com/static/images/avatar/2.jpg',
            'https://mui.com/static/images/avatar/3.jpg',
            'https://mui.com/static/images/avatar/4.jpg'
        ],
        applicantCount: 42,
        deadline: 'Oct 24, 2023',
        status: 'Published',
        responsibilities: 'We are looking for an experienced Senior Product Designer to join our remote-first team. You will be responsible for defining the user experience for our core recruitment platform, working closely with PMs and Engineers to ship high-quality features. You will lead design critiques, mentor junior designers, and contribute to our design system.',
        requirements: {
            education: "Bachelor's Degree in Design, HCI, or related field",
            experience: 'Senior Level (5+ years)',
            skills: [
                'Strong portfolio demonstrating UX/UI skills',
                'Proficiency in Figma and prototyping tools',
                'Experience with Design Systems'
            ]
        },
        postedDate: 'Oct 01, 2023'
    },
    {
        id: '#JOB-2023-002',
        title: 'Marketing Coordinator',
        department: 'Marketing',
        location: 'On-site',
        type: 'Full-time',
        openings: 2,
        hiringManager: {
            name: 'Sarah J.',
            img: 'https://mui.com/static/images/avatar/2.jpg'
        },
        applicants: [
            'https://mui.com/static/images/avatar/5.jpg'
        ],
        applicantCount: 12,
        deadline: 'Oct 30, 2023',
        status: 'Published',
        responsibilities: 'Support the marketing team in executing campaigns, managing social media, and coordinating events. You will be responsible for tracking performance metrics and ensuring brand consistency across all channels.',
        requirements: {
            education: "Bachelor's Degree in Marketing or Communications",
            experience: 'Entry Level (1-2 years)',
            skills: [
                'Excellent communication and writing skills',
                'Experience with social media management tools',
                'Ability to work in a fast-paced environment'
            ]
        },
        postedDate: 'Oct 05, 2023'
    },
    {
        id: '#JOB-2023-005',
        title: 'Full Stack Developer',
        department: 'Engineering',
        location: 'Remote',
        type: 'Full-time',
        openings: 3,
        hiringManager: {
            name: 'David K.',
            img: 'https://mui.com/static/images/avatar/3.jpg'
        },
        applicants: [],
        applicantCount: 0,
        deadline: 'Nov 15, 2023',
        status: 'Draft',
        responsibilities: 'Develop and maintain scalable web applications using React and Node.js. Collaborate with cross-functional teams to define, design, and ship new features.',
        requirements: {
            education: "Bachelor's Degree in Computer Science",
            experience: 'Mid Level (3+ years)',
            skills: [
                'Proficiency in JavaScript, React, and Node.js',
                'Experience with SQL and NoSQL databases',
                'Solid understanding of web security best practices'
            ]
        },
        postedDate: 'Oct 10, 2023'
    },
    {
        id: '#JOB-2023-008',
        title: 'Account Executive',
        department: 'Sales',
        location: 'Hybrid',
        type: 'Full-time',
        openings: 1,
        hiringManager: {
            name: 'Emily R.',
            img: 'https://mui.com/static/images/avatar/4.jpg'
        },
        applicants: [
            'https://mui.com/static/images/avatar/6.jpg',
            'https://mui.com/static/images/avatar/7.jpg'
        ],
        applicantCount: 8,
        deadline: 'Oct 20, 2023',
        status: 'Expiring',
        responsibilities: 'Identify and qualify new sales opportunities, lead product demonstrations, and close deals. Build and maintain strong relationships with key accounts.',
        requirements: {
            education: "Bachelor's Degree in Business or related field",
            experience: 'Mid Level (3+ years)',
            skills: [
                'Proven track record in B2B sales',
                'Strong negotiation and presentation skills',
                'Experience with CRM software'
            ]
        },
        postedDate: 'Sep 25, 2023'
    },
    {
        id: '#JOB-2023-010',
        title: 'Product Manager',
        department: 'Product',
        location: 'On-site',
        type: 'Full-time',
        openings: 1,
        hiringManager: {
            name: 'Tom H.',
            img: 'https://mui.com/static/images/avatar/5.jpg'
        },
        applicants: [
            'https://mui.com/static/images/avatar/1.jpg',
            'https://mui.com/static/images/avatar/2.jpg'
        ],
        applicantCount: 24,
        deadline: 'Sep 15, 2023',
        status: 'Closed',
        responsibilities: 'Define product strategy and roadmap. Work closely with engineering, design, and marketing to deliver successful products.',
        requirements: {
            education: "Bachelor's Degree in a technical or business field",
            experience: 'Senior Level (5+ years)',
            skills: [
                'Strong analytical and problem-solving skills',
                'Experience with agile development methodologies',
                'Excellent leadership and communication skills'
            ]
        },
        postedDate: 'Sep 01, 2023'
    }
];
