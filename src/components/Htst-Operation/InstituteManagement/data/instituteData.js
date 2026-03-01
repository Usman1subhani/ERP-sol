import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import AssignmentLateOutlinedIcon from '@mui/icons-material/AssignmentLateOutlined';
import MapOutlinedIcon from '@mui/icons-material/MapOutlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';

export const instituteStats = [
    {
        title: 'TOTAL INSTITUTES',
        primaryValue: '142',
        secondaryValue: '',
        color: '#2563eb', // Blue
        iconPrimary: SchoolOutlinedIcon,
        footerType: 'tag',
        tagLabel: '+4 this month'
    },
    {
        title: 'PENDING AUDIT',
        primaryValue: '3',
        secondaryValue: '',
        color: '#f59e0b', // Orange
        iconPrimary: AssignmentLateOutlinedIcon,
        footerType: 'tag',
        tagLabel: 'Requires attention'
    },
    {
        title: 'ACTIVE ROUTES',
        primaryValue: '89',
        secondaryValue: '',
        color: '#3b82f6', // Light Blue
        iconPrimary: MapOutlinedIcon,
        footerType: 'tag',
        tagLabel: 'Covering 12 zones'
    },
    {
        title: 'COMPLIANCE RATE',
        primaryValue: '98.5%',
        secondaryValue: '',
        color: '#9333ea', // Purple
        iconPrimary: VerifiedUserOutlinedIcon,
        footerType: 'tag',
        tagLabel: 'HTST Standards met'
    }
];

export const INSTITUTES_DATA = [
    {
        id: 'LHS-2024-001',
        name: 'Lincoln High School',
        status: 'Active',
        type: 'Public School',
        grades: 'Grades 9-12',
        address: '421 Elm Street, North District, Springfield, IL 62704',
        shortAddress: '421 Elm Street, North District',
        zone: 'North Zone',
        operatingHours: '07:30 AM - 04:30 PM',
        timezone: 'CST (UTC-6)',
        contactInfo: {
            phone: '+1 (555) 123-4567',
            email: 'admin@lincolnhs.edu'
        },
        transportSpecs: [
            { label: 'Loading Dock A', desc: 'Rear entrance, max height 14ft.' },
            { label: 'Vehicle Restriction', desc: 'No heavy freight during dismissal (2:30-3:30 PM).' }
        ],
        compliance: [
            { label: 'Temp Log Reqd', color: 'primary' },
            { label: 'Sanitization Check', color: 'default' }
        ],
        activeRoutes: 12,
        studentsServed: 845,
        keyContacts: [
            { name: 'Sarah Jenkins', role: 'Principal', img: 'https://mui.com/static/images/avatar/1.jpg' },
            { name: 'Mike Ross', role: 'Logistics Coordinator', img: 'https://mui.com/static/images/avatar/2.jpg' }
        ],
        img: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=300&fit=crop',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d88675.77287737078!2d-74.06735347948936!3d40.73919570030072!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25b0a124cbfbb%3A0x42ec2ec9bdada532!2sCollege%20Prep%20360!5e1!3m2!1sen!2s!4v1767783614552!5m2!1sen!2s'
    },
    {
        id: 'ORE-2024-045',
        name: 'Oakridge Elementary',
        status: 'Active',
        type: 'Private School',
        grades: 'Grades K-5',
        address: '880 Oak Lane, South Valley, Springfield, IL 62705',
        shortAddress: '880 Oak Lane, South Valley',
        zone: 'South Zone',
        operatingHours: '08:00 AM - 03:00 PM',
        timezone: 'CST (UTC-6)',
        contactInfo: {
            phone: '+1 (555) 234-5678',
            email: 'info@oakridge.edu'
        },
        transportSpecs: [
            { label: 'Front Curb', desc: 'Main entrance pickup only.' }
        ],
        compliance: [
            { label: 'Sanitization Check', color: 'default' }
        ],
        activeRoutes: 8,
        studentsServed: 420,
        keyContacts: [
            { name: 'John Doe', role: 'Headmaster', img: 'https://mui.com/static/images/avatar/3.jpg' }
        ],
        img: 'https://images.unsplash.com/photo-1541339907198-e08756ebafe3?w=400&h=300&fit=crop',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.142293761894!2d-73.98773128459391!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25850e0d5db61%3A0x6b772c72b1049ad6!2sTimes%20Square!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s'
    },
    {
        id: 'TVI-2024-112',
        name: 'Tech Valley Institute',
        status: 'Audit',
        type: 'Technical College',
        grades: 'Higher Ed',
        address: '10 Innovation Dr, Tech Park, Springfield, IL 62706',
        shortAddress: '10 Innovation Dr, Tech Park',
        zone: 'East Zone',
        operatingHours: '09:00 AM - 09:00 PM',
        timezone: 'CST (UTC-6)',
        contactInfo: {
            phone: '+1 (555) 345-6789',
            email: 'contact@techvalley.edu'
        },
        transportSpecs: [],
        compliance: [],
        activeRoutes: 15,
        studentsServed: 1200,
        keyContacts: [],
        img: 'https://images.unsplash.com/photo-1562774053-701939374585?w=400&h=300&fit=crop',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12692.6105307502!2d-122.08405766835938!3d37.42199988448106!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fb24ad4968df3%3A0xe549504519965158!2sGoogleplex!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s'
    },
    {
        id: 'SMA-2023-099',
        name: "St. Mary's Academy",
        status: 'Inactive',
        type: 'Charter School',
        grades: 'Grades 6-8',
        address: '200 Church St, Old Town, Springfield, IL 62701',
        shortAddress: '200 Church St, Old Town',
        zone: 'Central Zone',
        operatingHours: '08:00 AM - 04:00 PM',
        timezone: 'CST (UTC-6)',
        contactInfo: {
            phone: '+1 (555) 456-7890',
            email: 'office@stmarys.org'
        },
        transportSpecs: [],
        compliance: [],
        activeRoutes: 0,
        studentsServed: 350,
        keyContacts: [],
        img: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=300&fit=crop',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.8354345706546!2d144.9537353153224!3d-37.816279742021665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0x5045675218ce6e0!2zTWVsYm91cm5lIFZJQywgQXVzdHJhbGlh!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s'
    },
    {
        id: 'WSH-2024-023',
        name: 'Westside High',
        status: 'Active',
        type: 'Public School',
        grades: 'Grades 9-12',
        address: '550 West Blvd, North District, Springfield, IL 62704',
        shortAddress: '550 West Blvd, North District',
        zone: 'North Zone',
        operatingHours: '07:30 AM - 04:30 PM',
        timezone: 'CST (UTC-6)',
        contactInfo: {
            phone: '+1 (555) 567-8901',
            email: 'admin@westside.edu'
        },
        transportSpecs: [],
        compliance: [],
        activeRoutes: 10,
        studentsServed: 950,
        keyContacts: [],
        img: 'https://images.unsplash.com/photo-1541339907198-e08756ebafe3?w=400&h=300&fit=crop',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.99162569375!2d2.29229261566!3d48.85837007928746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e2964e34e2d%3A0x8ddca9ee380ef7e0!2sEiffel%20Tower!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s'
    }
];
