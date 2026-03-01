export const OPERATIONAL_STATS = [
    {
        title: 'Total Rides Completed',
        value: '96.2%',
        change: '+2.8%',
        subtitle: 'vs last month',
        color: '#10b981'
    },
    {
        title: 'Avg Safety Duration',
        value: '4m 12s',
        change: '-8%',
        subtitle: 'time reduction',
        color: '#f59e0b'
    },
    {
        title: 'Total Distance',
        value: '87.5%',
        change: '+5%',
        subtitle: 'vs last month',
        color: '#3b82f6'
    },
    {
        title: 'On-route Incidents',
        value: '5',
        change: '-2',
        subtitle: 'vs last month',
        color: '#ef4444'
    }
];

export const PERFORMANCE_TRENDS = {
    categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    series: [
        { name: 'Distance', data: [120, 135, 145, 130, 150, 140, 155] },
        { name: 'Rides', data: [80, 90, 95, 85, 100, 95, 105] }
    ]
};

export const INCIDENT_TYPES = [
    { name: 'Traffic Delay', value: 18, color: '#3b82f6' },
    { name: 'Route Deviation', value: 12, color: '#f59e0b' },
    { name: 'Mech Breakdown', value: 8, color: '#ef4444' },
    { name: 'Weather-related', value: 6, color: '#64748b' }
];

export const RECENT_RIDES = [
    {
        id: '#RT-8821',
        driver: 'John Doe',
        driverId: '88219',
        driverImg: 'https://mui.com/static/images/avatar/1.jpg',
        vehicle: 'Bus #402',
        vehicleModel: 'Volvo FH16',
        schedStart: 'Oct 24, 08:00',
        schedEnd: 'Oct 24, 10:00',
        actStart: 'Oct 24, 08:15',
        actEnd: 'Oct 24, 10:30',
        status: 'Completed',
        duration: '2h 15m'
    },
    {
        id: '#RT-8822',
        driver: 'Jane Smith',
        driverId: '88220',
        driverImg: 'https://mui.com/static/images/avatar/2.jpg',
        vehicle: 'Van #110',
        vehicleModel: 'Scania R500',
        schedStart: 'Oct 24, 09:00',
        schedEnd: 'Oct 24, 11:00',
        actStart: 'Oct 24, 08:55',
        actEnd: 'Oct 24, 10:55',
        status: 'Completed',
        duration: '2h 00m'
    },
    {
        id: '#RT-8823',
        driver: 'Mike Ross',
        driverId: '88221',
        driverImg: 'https://mui.com/static/images/avatar/3.jpg',
        vehicle: 'Bus #305',
        vehicleModel: 'Mercedes Sprinter',
        schedStart: 'Oct 24, 07:30',
        schedEnd: 'Oct 24, 08:30',
        actStart: 'Oct 24, 07:25',
        actEnd: 'Oct 24, 08:20',
        status: 'Completed',
        duration: '55m'
    },
    {
        id: '#RT-8824',
        driver: 'Sarah Connor',
        driverId: '88222',
        driverImg: 'https://mui.com/static/images/avatar/4.jpg',
        vehicle: 'Bus #412',
        vehicleModel: 'MAN TGX',
        schedStart: 'Oct 24, 10:00',
        schedEnd: 'Oct 24, 12:00',
        actStart: 'Oct 24, 10:05',
        actEnd: 'Oct 24, 12:02',
        status: 'Completed',
        duration: '1h 57m'
    },
    {
        id: '#RT-8825',
        driver: 'Robert B.',
        driverId: '88223',
        driverImg: 'https://mui.com/static/images/avatar/5.jpg',
        vehicle: 'Van #15',
        vehicleModel: 'Ford Transit',
        schedStart: 'Oct 24, 11:00',
        schedEnd: 'Oct 24, 13:00',
        actStart: 'Oct 24, 11:10',
        actEnd: 'Oct 24, 13:05',
        status: 'Completed',
        duration: '1h 55m'
    }
];
