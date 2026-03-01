import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import PersonAddAlt1OutlinedIcon from '@mui/icons-material/PersonAddAlt1Outlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import BlockOutlinedIcon from '@mui/icons-material/BlockOutlined';

export const applicantStats = [
    {
        title: 'Total Applicants',
        primaryValue: '1,240',
        secondaryValue: '',
        color: '#2563eb', // Blue
        iconPrimary: PeopleAltOutlinedIcon,
        footerType: 'tag',
        tagLabel: '+12% this month'
    },
    {
        title: 'New Applications',
        primaryValue: '85',
        secondaryValue: '',
        color: '#9333ea', // Purple
        iconPrimary: PersonAddAlt1OutlinedIcon,
        footerType: 'tag',
        tagLabel: '24 today'
    },
    {
        title: 'Interviews',
        primaryValue: '32',
        secondaryValue: '',
        color: '#10b981', // Green
        iconPrimary: CheckCircleOutlineIcon,
        footerType: 'tag',
        tagLabel: '5 upcoming'
    },
    {
        title: 'Rejected',
        primaryValue: '154',
        secondaryValue: '',
        color: '#ef4444', // Red
        iconPrimary: BlockOutlinedIcon,
        footerType: 'tag',
        tagLabel: 'Avg. 15%'
    }
];

export const APPLICANTS_DATA = [
    {
        id: '#APP-2023-101',
        name: 'John Doe',
        jobTitle: 'Senior UX Designer',
        experience: '6 Years',
        appliedDate: 'Oct 24, 2023',
        status: 'Under Review',
        img: 'https://mui.com/static/images/avatar/1.jpg',
        location: 'San Francisco, CA',
        contactInfo: {
            email: 'john.doe@example.com',
            phone: '+1 234 567 890',
            address: 'San Francisco, CA, USA'
        },
        documents: [
            { name: 'Resume_John_D.pdf', size: '2.4 MB', type: 'pdf', date: 'Oct 24' },
            { name: 'Portfolio Website', url: 'johndoe.design', type: 'link' }
        ],
        notes: [
            { author: 'Mark Tech (Reviewer)', content: 'Strong technical background. Portfolio shows great React expertise. Recommend for initial screening.', color: '#fffbeb' }
        ]
    },
    {
        id: '#APP-2023-102',
        name: 'Jane Smith',
        jobTitle: 'Marketing Coordinator',
        experience: '2 Years',
        appliedDate: 'Oct 25, 2023',
        status: 'Interview',
        img: 'https://mui.com/static/images/avatar/2.jpg',
        location: 'New York, NY',
        contactInfo: {
            email: 'jane.smith@example.com',
            phone: '+1 345 678 901',
            address: 'New York, NY, USA'
        },
        documents: [
            { name: 'Jane_Smith_CV.pdf', size: '1.8 MB', type: 'pdf', date: 'Oct 25' }
        ],
        notes: []
    },
    {
        id: '#APP-2023-103',
        name: 'Robert Brown',
        jobTitle: 'Full Stack Developer',
        experience: '4 Years',
        appliedDate: 'Oct 26, 2023',
        status: 'New',
        img: 'https://mui.com/static/images/avatar/3.jpg',
        location: 'London, UK',
        contactInfo: {
            email: 'robert.brown@example.com',
            phone: '+1 456 789 012',
            address: 'London, UK'
        },
        documents: [
            { name: 'RobertB_Resume.pdf', size: '3.1 MB', type: 'pdf', date: 'Oct 26' }
        ],
        notes: []
    },
    {
        id: '#APP-2023-104',
        name: 'Emily Davis',
        jobTitle: 'Account Executive',
        experience: '5 Years',
        appliedDate: 'Oct 27, 2023',
        status: 'Hired',
        img: 'https://mui.com/static/images/avatar/4.jpg',
        location: 'Chicago, IL',
        contactInfo: {
            email: 'emily.davis@example.com',
            phone: '+1 567 890 123',
            address: 'Chicago, IL, USA'
        },
        documents: [
            { name: 'Emily_Resume.pdf', size: '2.2 MB', type: 'pdf', date: 'Oct 27' }
        ],
        notes: []
    },
    {
        id: '#APP-2023-105',
        name: 'Michael Wilson',
        jobTitle: 'Product Manager',
        experience: '7 Years',
        appliedDate: 'Oct 28, 2023',
        status: 'Rejected',
        img: 'https://mui.com/static/images/avatar/5.jpg',
        location: 'Austin, TX',
        contactInfo: {
            email: 'michael.wilson@example.com',
            phone: '+1 678 901 234',
            address: 'Austin, TX, USA'
        },
        documents: [
            { name: 'Wilson_PM_Resume.pdf', size: '2.5 MB', type: 'pdf', date: 'Oct 28' }
        ],
        notes: []
    }
];
