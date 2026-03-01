export const HUB_STATS = [
    { title: 'ACTIVE ROUTES', value: '142', change: '+2.1%', icon: 'routes', color: '#2563eb' },
    { title: 'DRIVERS ACTIVE', value: '118', change: '+1.5%', icon: 'drivers', color: '#10b981' },
    { title: 'ON-TIME %', value: '98.4%', change: '+0.4%', icon: 'time', color: '#8b5cf6' },
    { title: 'CRITICAL ALERTS', value: '3', change: 'New', icon: 'alerts', color: '#ef4444' }
];

export const HUB_ROUTES = {
    am: [
        {
            id: 'RT-1042-A',
            status: 'In Transit',
            driver: 'John D.',
            driverImg: 'https://mui.com/static/images/avatar/1.jpg',
            vehicle: 'Bus #402',
            destination: 'Lincoln High School',
            eta: '07:45 AM',
            mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115814.24434720937!2d67.04381816!3d24.848037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e06602d4783%3A0xb974c5d82d43e506!2sKarachi%2C%20Karachi%20City%2C%20Sindh!5e0!3m2!1sen!2s!4v1698310000000!5m2!1sen!2s'
        },
        {
            id: 'RT-2201-B',
            status: 'In Transit',
            driver: 'Sarah M.',
            driverImg: 'https://mui.com/static/images/avatar/2.jpg',
            vehicle: 'Van #110',
            destination: 'Washington Elementary',
            eta: '07:52 AM',
            mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.142293761894!2d-73.98773128459391!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25850e0d5db61%3A0x6b772c72b1049ad6!2sTimes%20Square!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s'
        },
        {
            id: 'RT-3099-A',
            status: 'Delayed',
            driver: 'Mike R.',
            driverImg: 'https://mui.com/static/images/avatar/3.jpg',
            vehicle: 'Bus #305',
            destination: 'Oak Ridge Academy',
            eta: '08:15 AM',
            mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12692.6105307502!2d-122.08405766835938!3d37.42199988448106!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fb24ad4968df3%3A0xe549504519965158!2sGoogleplex!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s'
        },
        {
            id: 'RT-1105-C',
            status: 'Completed',
            driver: 'Elena P.',
            driverImg: 'https://mui.com/static/images/avatar/4.jpg',
            vehicle: 'Bus #412',
            destination: 'Northside Middle',
            eta: '07:20 AM',
            mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.8354345706546!2d144.9537353153224!3d-37.816279742021665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0x5045675218ce6e0!2zTWVsYm91cm5lIFZJQywgQXVzdHJhbGlh!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s'
        },
        {
            id: 'RT-4402-B',
            status: 'Unassigned',
            driver: 'Unassigned',
            driverImg: null,
            vehicle: '--',
            destination: 'Valley View Special Ed',
            eta: '--:--',
            mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.99162569375!2d2.29229261566!3d48.85837007928746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e2964e34e2d%3A0x8ddca9ee380ef7e0!2sEiffel%20Tower!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s'
        },
        {
            id: 'RT-5021-A',
            status: 'In Transit',
            driver: 'Alex M.',
            driverImg: 'https://mui.com/static/images/avatar/5.jpg',
            vehicle: 'Bus #102',
            destination: 'West Academy',
            eta: '07:30 AM',
            mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.56!2d73.08!3d33.68!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df948!2sIslamabad!5e0!3m2!1sen!2s!4v1680000000000'
        },
        {
            id: 'RT-6012-P',
            status: 'Delayed',
            driver: 'Chris T.',
            driverImg: 'https://mui.com/static/images/avatar/6.jpg',
            vehicle: 'Van #08',
            destination: 'East High',
            eta: '08:05 AM',
            mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430!2d74.35!3d31.52!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391904!2sLahore!5e0!3m2!1sen!2s!4v1680000000000'
        },
        {
            id: 'RT-7088-C',
            status: 'Completed',
            driver: 'Emma W.',
            driverImg: 'https://mui.com/static/images/avatar/7.jpg',
            vehicle: 'Bus #505',
            destination: 'City School',
            eta: '07:15 AM',
            mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430!2d67.0!3d24.8!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33!2sClifton!5e0!3m2!1sen!2s!4v1680000000000'
        },
        {
            id: 'RT-8011-M',
            status: 'In Transit',
            driver: 'Robert B.',
            driverImg: 'https://mui.com/static/images/avatar/8.jpg',
            vehicle: 'Bus #202',
            destination: 'Green Valley',
            eta: '07:55 AM',
            mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430!2d73.0!3d33.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df9!2sRawalpindi!5e0!3m2!1sen!2s!4v1680000000000'
        },
        {
            id: 'RT-9015-D',
            status: 'Pending',
            driver: 'Sophia L.',
            driverImg: 'https://mui.com/static/images/avatar/9.jpg',
            vehicle: 'Van #15',
            destination: 'Pre-School Center',
            eta: '08:30 AM',
            mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430!2d73.0!3d31.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39224!2sFaisalabad!5e0!3m2!1sen!2s!4v1680000000000'
        }
    ],
    pm: [
        {
            id: 'RT-1042-P',
            status: 'Pending',
            driver: 'John D.',
            driverImg: 'https://mui.com/static/images/avatar/1.jpg',
            vehicle: 'Bus #402',
            destination: 'Lincoln High School',
            eta: '02:45 PM',
            mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115814.24434720937!2d67.04381816!3d24.848037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e06602d4783%3A0xb974c5d82d43e506!2sKarachi%2C%20Karachi%20City%2C%20Sindh!5e0!3m2!1sen!2s!4v1698310000000!5m2!1sen!2s'
        },
        {
            id: 'RT-2201-Q',
            status: 'Pending',
            driver: 'Sarah M.',
            driverImg: 'https://mui.com/static/images/avatar/2.jpg',
            vehicle: 'Van #110',
            destination: 'Washington Elementary',
            eta: '03:15 PM',
            mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.142293761894!2d-73.98773128459391!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25850e0d5db61%3A0x6b772c72b1049ad6!2sTimes%20Square!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s'
        },
        {
            id: 'RT-3099-B',
            status: 'Unassigned',
            driver: 'Unassigned',
            driverImg: null,
            vehicle: '--',
            destination: 'Oak Ridge Academy',
            eta: '03:30 PM',
            mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12692.6105307502!2d-122.08405766835938!3d37.42199988448106!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fb24ad4968df3%3A0xe549504519965158!2sGoogleplex!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s'
        },
        {
            id: 'RT-4044-P',
            status: 'Pending',
            driver: 'Mike R.',
            driverImg: 'https://mui.com/static/images/avatar/3.jpg',
            vehicle: 'Bus #305',
            destination: 'Southside High',
            eta: '03:00 PM',
            mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.8354345706546!2d144.9537353153224!3d-37.816279742021665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0x5045675218ce6e0!2zTWVsYm91cm5lIFZJQywgQXVzdHJhbGlh!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s'
        },
        {
            id: 'RT-5055-Q',
            status: 'Pending',
            driver: 'Elena P.',
            driverImg: 'https://mui.com/static/images/avatar/4.jpg',
            vehicle: 'Bus #412',
            destination: 'Northview High',
            eta: '02:50 PM',
            mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.99162569375!2d2.29229261566!3d48.85837007928746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e2964e34e2d%3A0x8ddca9ee380ef7e0!2sEiffel%20Tower!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s'
        },
        {
            id: 'RT-6066-P',
            status: 'Pending',
            driver: 'Alex M.',
            driverImg: 'https://mui.com/static/images/avatar/5.jpg',
            vehicle: 'Bus #102',
            destination: 'Central High',
            eta: '03:10 PM',
            mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.56!2d73.08!3d33.68!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df948!2sIslamabad!5e0!3m2!1sen!2s!4v1680000000000'
        },
        {
            id: 'RT-7077-Q',
            status: 'Unassigned',
            driver: 'Unassigned',
            driverImg: null,
            vehicle: '--',
            destination: 'West Center',
            eta: '03:20 PM',
            mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430!2d74.35!3d31.52!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391904!2sLahore!5e0!3m2!1sen!2s!4v1680000000000'
        },
        {
            id: 'RT-8088-P',
            status: 'Pending',
            driver: 'Emma W.',
            driverImg: 'https://mui.com/static/images/avatar/7.jpg',
            vehicle: 'Bus #505',
            destination: 'East Academy',
            eta: '02:30 PM',
            mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430!2d67.0!3d24.8!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33!2sClifton!5e0!3m2!1sen!2s!4v1680000000000'
        },
        {
            id: 'RT-9099-Q',
            status: 'Pending',
            driver: 'Robert B.',
            driverImg: 'https://mui.com/static/images/avatar/8.jpg',
            vehicle: 'Bus #202',
            destination: 'South Valley',
            eta: '03:45 PM',
            mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430!2d73.0!3d33.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df9!2sRawalpindi!5e0!3m2!1sen!2s!4v1680000000000'
        },
        {
            id: 'RT-1010-P',
            status: 'Pending',
            driver: 'Sophia L.',
            driverImg: 'https://mui.com/static/images/avatar/9.jpg',
            vehicle: 'Van #15',
            destination: 'North Primary',
            eta: '04:00 PM',
            mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430!2d73.0!3d31.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39224!2sFaisalabad!5e0!3m2!1sen!2s!4v1680000000000'
        }
    ]
};

export const LIVE_ALERTS = [
    {
        id: 1,
        message: 'Vehicle 402 Breakdown reported on I-95 South.',
        time: '10:42 AM',
        priority: 'High Priority',
        type: 'breakdown'
    },
    {
        id: 2,
        message: 'Driver J. Doe late check-in for PM Route.',
        time: '10:15 AM',
        priority: 'Warning',
        type: 'late'
    },
    {
        id: 3,
        message: 'School closure updated: Westside High.',
        time: '09:30 AM',
        priority: 'Info',
        type: 'closure'
    }
];

export const STANDBY_DRIVERS = [
    {
        id: 1,
        name: 'Tom H.',
        vehicle: 'Bus #22 (Spare)',
        img: 'https://mui.com/static/images/avatar/5.jpg',
        status: 'Available'
    },
    {
        id: 2,
        name: 'Alice K.',
        vehicle: 'Van #12',
        img: 'https://mui.com/static/images/avatar/6.jpg',
        status: 'Available'
    }
];
