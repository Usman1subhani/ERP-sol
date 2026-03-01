import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined';

export const assistantStats = [
    {
        title: 'TOTAL ASSISTANTS',
        primaryValue: '42',
        secondaryValue: '',
        color: '#2563eb',
        iconPrimary: PeopleAltOutlinedIcon,
        footerType: 'tag',
        tagLabel: '+2%'
    },
    {
        title: 'DOCUMENT COMPLIANCE',
        primaryValue: '94%',
        secondaryValue: '',
        color: '#4f46e5',
        iconPrimary: VerifiedUserOutlinedIcon,
        footerType: 'tag',
        tagLabel: '3 Expiring'
    },
    {
        title: 'UNASSIGNED & AVAILABLE',
        primaryValue: '7',
        secondaryValue: '',
        color: '#1e293b',
        iconPrimary: EventAvailableOutlinedIcon,
        footerType: 'tag',
        tagLabel: 'PAs ready for deployment'
    }
];

export const ASSISTANTS_DATA = [
    {
        id: 'PA-8821',
        name: 'Sarah Jenkins',
        email: 'sarah.j@htst.com',
        phone: '+1 (555) 019-2834',
        img: 'https://mui.com/static/images/avatar/1.jpg',
        status: 'Active',
        assignedRoute: 'Route 5B',
        vehicle: 'Vehicle #402',
        complianceStatus: 'Compliant',
        complianceDetail: 'Next review: Dec 2024',
        availability: [true, true, true, true, true, false, false], // M T W T F S S
        documents: [
            { name: 'DBS Enhanced Check', status: 'Valid' },
            { name: 'First Aid L3', status: 'Valid' },
            { name: 'Safeguarding Cert', status: 'Expiring', expDate: '14 Dec' }
        ],
        currentAssignment: {
            route: 'Route 5B - Downtown Loop',
            driver: 'Marcus Doe (Vehicle #402)'
        }
    },
    {
        id: 'PA-9902',
        name: 'David Kim',
        email: 'david.k@htst.com',
        phone: '+1 (555) 987-6543',
        img: 'https://mui.com/static/images/avatar/2.jpg',
        status: 'On Leave',
        assignedRoute: '-',
        vehicle: '',
        complianceStatus: 'Expiring Soon',
        complianceDetail: 'DBS: 14 days left',
        availability: [false, true, true, true, true, false, false],
        documents: [
            { name: 'DBS Enhanced Check', status: 'Expiring', expDate: '2 weeks' }
        ],
        currentAssignment: {
            route: '',
            driver: ''
        }
    },
    {
        id: 'PA-7721',
        name: 'Michael Chen',
        email: 'm.chen@htst.com',
        phone: '+1 (555) 345-6789',
        img: 'https://mui.com/static/images/avatar/3.jpg',
        status: 'Off-duty',
        assignedRoute: '-',
        vehicle: '',
        complianceStatus: 'Compliant',
        complianceDetail: 'All documents valid',
        availability: [true, true, true, true, true, true, true],
        documents: [
            { name: 'DBS Enhanced Check', status: 'Valid' }
        ],
        currentAssignment: {
            route: '',
            driver: ''
        }
    },
    {
        id: 'PA-3341',
        name: 'Elena Lopez',
        email: 'elena.l@htst.com',
        phone: '+1 (555) 234-5678',
        img: 'https://mui.com/static/images/avatar/4.jpg',
        status: 'Suspended',
        assignedRoute: 'Unassigned',
        vehicle: '',
        complianceStatus: 'Non Compliant',
        complianceDetail: 'Safeguarding L2 Expired',
        availability: [false, false, false, false, false, false, false],
        documents: [
            { name: 'Safeguarding Cert', status: 'Expired' }
        ],
        currentAssignment: {
            route: '',
            driver: ''
        }
    }
];
