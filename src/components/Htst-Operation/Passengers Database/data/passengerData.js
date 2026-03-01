import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import AltRouteOutlinedIcon from '@mui/icons-material/AltRouteOutlined';
import MedicalServicesOutlinedIcon from '@mui/icons-material/MedicalServicesOutlined';

export const passengerStats = [
    {
        title: 'Total Passengers',
        primaryValue: '2,845',
        secondaryValue: '',
        color: '#2563eb',
        iconPrimary: PeopleAltOutlinedIcon,
        footerType: 'tag',
        tagLabel: '+12%'
    },
    {
        title: 'Active Routes',
        primaryValue: '142',
        secondaryValue: '',
        color: '#f59e0b',
        iconPrimary: AltRouteOutlinedIcon,
        footerType: 'tag',
        tagLabel: '+5%'
    },
    {
        title: 'Special Needs Cases',
        primaryValue: '318',
        secondaryValue: '',
        color: '#9333ea',
        iconPrimary: MedicalServicesOutlinedIcon,
        footerType: 'tag',
        tagLabel: '-2%'
    }
];

export const PASSENGERS_DATA = [
    {
        id: 'HTST-8821',
        name: 'Sarah Jenkins',
        img: 'https://mui.com/static/images/avatar/1.jpg',
        institute: 'North Valley Tech',
        route: 'R-102',
        shift: 'Morning Shift',
        status: 'Active',
        needs: ['Wheelchair'],
        email: 'sarah.j@student.edu',
        phone: '+1 (555) 012-3456',
        address: '124 Maple Avenue, Apt 4B, Springfield, IL 62704',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.142293761894!2d-73.98773128459391!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25850e0d5db61%3A0x6b772c72b1049ad6!2sTimes%20Square!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s',
        alerts: [
            { label: 'Severe Peanut Allergy', type: 'error' },
            { label: 'Wheelchair Required', type: 'warning' }
        ]
    },
    {
        id: 'HTST-8822',
        name: 'Michael Chen',
        img: 'https://mui.com/static/images/avatar/2.jpg',
        institute: 'Westside High',
        route: 'Unassigned',
        shift: '',
        status: 'Pending',
        needs: [],
        email: 'm.chen@student.edu',
        phone: '+1 (555) 987-6543',
        address: '550 West Blvd, Springfield, IL 62704',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12692.6105307502!2d-122.08405766835938!3d37.42199988448106!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fb24ad4968df3%3A0xe549504519965158!2sGoogleplex!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s',
        alerts: []
    },
    {
        id: 'HTST-8823',
        name: 'Emily Davis',
        img: 'https://mui.com/static/images/avatar/3.jpg',
        institute: 'North Valley Tech',
        route: 'R-105',
        shift: 'Evening Shift',
        status: 'Active',
        needs: [],
        email: 'emily.d@student.edu',
        phone: '+1 (555) 456-7890',
        address: '200 Church St, Springfield, IL 62701',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.8354345706546!2d144.9537353153224!3d-37.816279742021665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0x5045675218ce6e0!2zTWVsYm91cm5lIFZJQywgQXVzdHJhbGlh!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s',
        alerts: []
    },
    {
        id: 'HTST-8824',
        name: 'Alex Johnson',
        img: 'https://mui.com/static/images/avatar/4.jpg',
        institute: 'Eastside Academy',
        route: 'R-102',
        shift: 'Morning Shift',
        status: 'Inactive',
        needs: ['Dietary'],
        email: 'alex.j@student.edu',
        phone: '+1 (555) 234-5678',
        address: '10 Innovation Dr, Springfield, IL 62706',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.99162569375!2d2.29229261566!3d48.85837007928746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e2964e34e2d%3A0x8ddca9ee380ef7e0!2sEiffel%20Tower!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s',
        alerts: [
            { label: 'Lactose Intolerant', type: 'info' }
        ]
    }
];
