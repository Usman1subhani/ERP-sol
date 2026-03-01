export const DASHBOARD_STATS = [
    {
        title: 'ACTIVE ROUTES',
        value: '14',
        change: '+2%',
        color: '#3b82f6',
        icon: 'routes'
    },
    {
        title: 'FLEET UTILIZATION',
        value: '82%',
        change: '+5%',
        color: '#3b82f6',
        icon: 'fleet'
    },
    {
        title: 'HTST COMPLIANCE',
        value: '99.2%',
        subtitle: 'Target: 99.0%',
        color: '#10b981',
        icon: 'compliance'
    },
    {
        title: 'CRITICAL ISSUES',
        value: '2',
        change: '8 New',
        color: '#ef4444',
        icon: 'issues'
    }
];

export const MAP_FILTERS = [
    { label: 'MOVING', color: '#10b981', count: 8, location: { lat: 40.7128, lng: -74.0060 } }, // New York
    { label: 'STOPPED', color: '#ef4444', count: 4, location: { lat: 40.7580, lng: -73.9855 } }, // Times Square
    { label: 'TEMP WARNING', color: '#f59e0b', count: 2, location: { lat: 40.7489, lng: -73.9680 } } // Queens
];

export const LIVE_OPERATIONS = [
    {
        id: 1,
        type: 'CRITICAL ALERT',
        title: 'Vehicle #402 - Engine Overheat',
        subtitle: 'Driver: M. Johnson - Route: RT-882',
        time: '2m ago',
        color: '#ef4444'
    },
    {
        id: 2,
        type: 'HTST WARNING',
        title: 'Temp deviation (>7°F)',
        subtitle: 'Vehicle #303 - Driver: S. Miller',
        time: '18m ago',
        color: '#f59e0b'
    },
    {
        id: 3,
        type: 'STATUS UPDATE',
        title: 'Delivery Completed',
        subtitle: 'Route RT-104 - Driver: D. Lee - Arrived 2m early',
        time: '32m ago',
        color: '#3b82f6'
    },
    {
        id: 4,
        type: 'MAINTENANCE',
        title: 'Service Completed',
        subtitle: 'Vehicle #115 - Oil Change + Inspection',
        time: '1h ago',
        color: '#10b981'
    }
];

export const ACTIVE_ROUTES = [
    {
        id: '#RT-882',
        driver: 'M. Johnson',
        driverImg: 'https://mui.com/static/images/avatar/1.jpg',
        location: 'I-95 North, Exit 42',
        temp: '34°',
        eta: '14:30',
        status: 'On Time'
    },
    {
        id: '#RT-309',
        driver: 'S. Miller',
        driverImg: 'https://mui.com/static/images/avatar/2.jpg',
        location: 'Hwy 101, Mile 80',
        temp: '39°',
        eta: '16:15',
        status: 'Delayed'
    },
    {
        id: '#RT-104',
        driver: 'D. Lee',
        driverImg: 'https://mui.com/static/images/avatar/3.jpg',
        location: 'Docking Bay 4',
        temp: '35°',
        eta: 'Arrived',
        status: 'Unloading'
    }
];

export const FINANCIAL_SNAPSHOT = {
    revenue: '$42,590',
    goal: '$55k',
    progress: 77,
    recentInvoices: [
        { id: 'INV-2024-001', client: 'Logistics Co.', status: 'Paid' },
        { id: 'INV-2024-002', client: 'HTST Partners', status: 'Pending' },
        { id: 'INV-2024-003', client: 'Global ABCD', status: 'Draft' }
    ]
};
