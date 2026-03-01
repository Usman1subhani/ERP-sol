import QueryBuilderIcon from '@mui/icons-material/QueryBuilder';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';

export const assignmentStats = [
    {
        title: 'TOTAL RECORDS',
        primaryValue: '1,248',
        iconPrimary: QueryBuilderIcon,
        color: '#2563eb',
        bgcolor: '#eff6ff'
    },
    {
        title: 'COMPLETED',
        primaryValue: '1,180',
        iconPrimary: CheckCircleOutlineIcon,
        color: '#15803d',
        bgcolor: '#f0fdf4'
    },
    {
        title: 'CANCELLED',
        primaryValue: '12',
        iconPrimary: CancelOutlinedIcon,
        color: '#dc2626',
        bgcolor: '#fef2f2'
    },
    {
        title: 'INSTITUTES',
        primaryValue: '8',
        iconPrimary: SchoolOutlinedIcon,
        color: '#7c3aed',
        bgcolor: '#f5f3ff'
    }
];

export const weeklyVolumeData = {
    height: 150,
    type: 'line',
    options: {
        chart: {
            id: 'weekly-assignment-volume',
            sparkline: {
                enabled: true
            }
        },
        dataLabels: {
            enabled: false
        },
        stroke: {
            curve: 'smooth',
            width: 3
        },
        tooltip: {
            fixed: {
                enabled: false
            },
            x: {
                show: false
            },
            y: {
                title: 'Assignment Volume'
            },
            marker: {
                show: false
            }
        },
        colors: ['#2563eb'],
        xaxis: {
            categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
        }
    },
    series: [
        {
            name: 'Volume',
            data: [30, 40, 35, 50, 49, 60, 70]
        }
    ]
};

export const ASSIGNMENTS_DATA = [
    {
        id: '#AST-8821',
        date: 'Oct 24, 2023',
        time: '08:00 AM',
        route: 'Route A-12',
        routeColor: '#ea580c',
        driver: 'John Smith',
        driverImg: 'https://mui.com/static/images/avatar/1.jpg',
        vehicle: 'V - 402',
        vehicleImg: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=200',
        pa: 'Sarah Jenkins',
        institute: 'Lincoln High',
        status: 'Completed',
        mileage: '124.5 km',
        stops: '12/12',
        passengers: '14',
        avgSpeed: '45 km/h',
        note: 'Trip completed without issues. Student count matched roster.',
        image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=400',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.142293761894!2d-73.98773128459391!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25850e0d5db61%3A0x6b772c72b1049ad6!2sTimes%20Square!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s'
    },
    {
        id: '#AST-8822',
        date: 'Oct 24, 2023',
        time: '07:45 AM',
        route: 'Route B-05',
        routeColor: '#8b5cf6',
        driver: 'Maria Garcia',
        driverImg: 'https://mui.com/static/images/avatar/2.jpg',
        vehicle: 'V - 105',
        vehicleImg: 'https://images.unsplash.com/photo-1586191128548-226d1082759e?auto=format&fit=crop&q=80&w=200',
        pa: 'Tom Wilson',
        institute: "St. Mary's",
        status: 'Completed',
        mileage: '98.2 km',
        stops: '10/10',
        passengers: '12',
        avgSpeed: '42 km/h',
        note: 'All good.',
        image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&q=80&w=400',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12692.6105307502!2d-122.08405766835938!3d37.42199988448106!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fb24ad4968df3%3A0xe549504519965158!2sGoogleplex!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s'
    },
    {
        id: '#AST-8823',
        date: 'Oct 23, 2023',
        time: '09:00 PM',
        route: 'Route C-99',
        routeColor: '#0ea5e9',
        driver: 'David Kim',
        driverImg: 'https://mui.com/static/images/avatar/3.jpg',
        vehicle: 'V - 303',
        vehicleImg: 'https://images.unsplash.com/photo-1549194388-f61be84a6e9e?auto=format&fit=crop&q=80&w=200',
        pa: 'N/A',
        institute: 'Tech Academy',
        status: 'Cancelled',
        mileage: '0 km',
        stops: '0/15',
        passengers: '0',
        avgSpeed: '0 km/h',
        note: 'Cancelled due to maintenance.',
        image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=400',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.8354345706546!2d144.9537353153224!3d-37.816279742021665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0x5045675218ce6e0!2zTWVsYm91cm5lIFZJQywgQXVzdHJhbGlh!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s'
    },
    {
        id: '#AST-8824',
        date: 'Oct 23, 2023',
        time: '08:00 AM',
        route: 'Route A-12',
        routeColor: '#ea580c',
        driver: 'John Smith',
        driverImg: 'https://mui.com/static/images/avatar/1.jpg',
        vehicle: 'V - 402',
        vehicleImg: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=200',
        pa: 'Sarah Jenkins',
        institute: 'Lincoln High',
        status: 'Completed',
        mileage: '125.1 km',
        stops: '12/12',
        passengers: '15',
        avgSpeed: '46 km/h',
        note: 'On time.',
        image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=400',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.99162569375!2d2.29229261566!3d48.85837007928746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e2964e34e2d%3A0x8ddca9ee380ef7e0!2sEiffel%20Tower!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s'
    },
    {
        id: '#AST-8821',
        date: 'Oct 24, 2023',
        time: '08:00 AM',
        route: 'Route A-12',
        routeColor: '#ea580c',
        driver: 'John Smith',
        driverImg: 'https://mui.com/static/images/avatar/1.jpg',
        vehicle: 'V - 402',
        vehicleImg: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=200',
        pa: 'Sarah Jenkins',
        institute: 'Lincoln High',
        status: 'Completed',
        mileage: '124.5 km',
        stops: '12/12',
        passengers: '14',
        avgSpeed: '45 km/h',
        note: 'Trip completed without issues. Student count matched roster.',
        image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=400',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.142293761894!2d-73.98773128459391!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25850e0d5db61%3A0x6b772c72b1049ad6!2sTimes%20Square!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s'
    },
    {
        id: '#AST-8821',
        date: 'Oct 24, 2023',
        time: '08:00 AM',
        route: 'Route A-12',
        routeColor: '#ea580c',
        driver: 'John Smith',
        driverImg: 'https://mui.com/static/images/avatar/1.jpg',
        vehicle: 'V - 402',
        vehicleImg: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=200',
        pa: 'Sarah Jenkins',
        institute: 'Lincoln High',
        status: 'Completed',
        mileage: '124.5 km',
        stops: '12/12',
        passengers: '14',
        avgSpeed: '45 km/h',
        note: 'Trip completed without issues. Student count matched roster.',
        image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=400',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.142293761894!2d-73.98773128459391!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25850e0d5db61%3A0x6b772c72b1049ad6!2sTimes%20Square!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s'
    },
];
