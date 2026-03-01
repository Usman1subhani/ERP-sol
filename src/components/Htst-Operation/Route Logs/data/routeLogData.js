import QueryBuilderIcon from '@mui/icons-material/QueryBuilder';
import TimerIcon from '@mui/icons-material/Timer';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';

export const routeLogStats = [
    {
        title: 'On-Time Performance',
        primaryValue: '94.5%',
        secondaryValue: '',
        color: '#2563eb',
        iconPrimary: QueryBuilderIcon,
        footerType: 'tag',
        tagLabel: '+2.1% vs last week'
    },
    {
        title: 'Avg Route Duration',
        primaryValue: '42m 15s',
        secondaryValue: '',
        color: '#7c3aed',
        iconPrimary: TimerIcon,
        footerType: 'tag',
        tagLabel: '- 0.0% stable'
    },
    {
        title: 'Total Routes Today',
        primaryValue: '1,248',
        secondaryValue: '',
        color: '#ea580c',
        iconPrimary: LocalShippingIcon,
        footerType: 'tag',
        tagLabel: '+12 logs generated'
    }
];

export const ROUTE_LOGS_DATA = [
    {
        id: '#RT-8821',
        driver: 'John Doe',
        driverId: '88219',
        driverImg: 'https://mui.com/static/images/avatar/1.jpg',
        vehicle: 'Truck 45',
        vehicleModel: 'Volvo FH16',
        vehicleImg: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=200',
        schedStart: 'Oct 24, 08:00',
        schedEnd: 'Oct 24, 10:00',
        actStart: 'Oct 24, 08:15',
        actEnd: 'Oct 24, 10:30',
        delayReason: 'Traffic Congestion',
        delayDetail: 'Automatically detected via telematics.',
        status: 'Delayed',
        duration: '2h 15m',
        timeline: [
            { event: 'ACTUAL START', time: '08:15 AM', location: 'Warehouse A, Dock 4', diff: '+15m diff', type: 'start' },
            { event: 'TRANSIT EVENT', time: 'Heavy Traffic Detected', location: 'I-95 Southbound, Mile 44', diff: '', type: 'event' },
            { event: 'ACTUAL END', time: '10:30 AM', location: 'Distribution Center North', diff: '+30m late', type: 'end' }
        ]
    },
    {
        id: '#RT-8822',
        driver: 'Jane Smith',
        driverId: '88220',
        driverImg: 'https://mui.com/static/images/avatar/2.jpg',
        vehicle: 'Truck 12',
        vehicleModel: 'Scania R500',
        vehicleImg: 'https://images.unsplash.com/photo-1586191128548-226d1082759e?auto=format&fit=crop&q=80&w=200',
        schedStart: 'Oct 24, 09:00',
        schedEnd: 'Oct 24, 11:00',
        actStart: 'Oct 24, 08:55',
        actEnd: 'Oct 24, 10:55',
        delayReason: '-',
        status: 'On Time',
        duration: '2h 00m',
        timeline: [
            { event: 'ACTUAL START', time: '08:55 AM', location: 'Warehouse B', diff: '-5m early', type: 'start' },
            { event: 'ACTUAL END', time: '10:55 AM', location: 'Distribution Center South', diff: '-5m early', type: 'end' }
        ]
    },
    {
        id: '#RT-8823',
        driver: 'Mike Ross',
        driverId: '88221',
        driverImg: 'https://mui.com/static/images/avatar/3.jpg',
        vehicle: 'Van 05',
        vehicleModel: 'Mercedes Sprinter',
        vehicleImg: 'https://images.unsplash.com/photo-1549194388-f61be84a6e9e?auto=format&fit=crop&q=80&w=200',
        schedStart: 'Oct 24, 07:30',
        schedEnd: 'Oct 24, 08:30',
        actStart: 'Oct 24, 07:25',
        actEnd: 'Oct 24, 08:20',
        delayReason: '-',
        status: 'Completed',
        duration: '55m',
        timeline: [
            { event: 'ACTUAL START', time: '07:25 AM', location: 'Local HUB', diff: '-5m early', type: 'start' },
            { event: 'ACTUAL END', time: '08:20 AM', location: 'Branch Office', diff: '-10m early', type: 'end' }
        ]
    },
    {
        id: '#RT-8824',
        driver: 'Sarah Connor',
        driverId: '88222',
        driverImg: 'https://mui.com/static/images/avatar/4.jpg',
        vehicle: 'Truck 33',
        vehicleModel: 'MAN TGX',
        vehicleImg: 'https://images.unsplash.com/photo-1592838064575-70ed626d3a44?auto=format&fit=crop&q=80&w=200',
        schedStart: 'Oct 24, 10:00',
        schedEnd: 'Oct 24, 12:00',
        actStart: 'Oct 24, 10:05',
        actEnd: 'Oct 24, 12:02',
        delayReason: 'Security Check',
        delayDetail: 'Customs inspection at Port 5.',
        status: 'Delayed',
        duration: '1h 57m',
        timeline: [
            { event: 'ACTUAL START', time: '10:05 AM', location: 'Port Entrance', diff: '+5m late', type: 'start' },
            { event: 'SECURITY CHECK', time: 'Random Inspection', location: 'Zone 4', diff: '', type: 'event' },
            { event: 'ACTUAL END', time: '12:02 PM', location: 'Warehouse C', diff: '+2m late', type: 'end' }
        ]
    }
];
