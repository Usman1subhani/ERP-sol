export const contractorCompaniesData = [
    {
        id: 1,
        companyName: 'Global Logistics Co.',
        contact: 'contact@globallog.com',
        assignedRoutes: 4,
        status: 'Active'
    },
    {
        id: 2,
        companyName: 'North Star Transit',
        contact: 'ops@northstar.com',
        assignedRoutes: 2,
        status: 'Pending'
    },
    {
        id: 3,
        companyName: 'City Movers',
        contact: 'info@citymovers.com',
        assignedRoutes: 7,
        status: 'Inactive'
    }
];

export const lotsData = [
    {
        id: 1,
        title: 'Lot A - Terminal 1',
        slots: 24,
        icon: 'A'
    },
    {
        id: 2,
        title: 'Lot B - Main Campus',
        slots: 12,
        icon: 'B'
    },
    {
        id: 3,
        title: 'North Deck Parking',
        slots: 40,
        icon: 'N'
    }
];

export const passengerTypesData = [
    {
        id: 1,
        label: 'VIP / Executive',
        priority: 'Priority 1',
        color: 'red'
    },
    {
        id: 2,
        label: 'Staff Member',
        priority: 'Priority 2',
        color: 'blue'
    },
    {
        id: 3,
        label: 'Student',
        priority: 'Priority 3',
        color: 'green'
    },
    {
        id: 4,
        label: 'Visitor / Guest',
        priority: 'Priority 4',
        color: 'gray'
    }
];

export const holidaysData = [
    {
        id: 1,
        title: 'National Holiday',
        recurrence: 'Annual Recurrence',
        type: 'HIGH PRIORITY'
    },
    {
        id: 2,
        title: 'Internal Break',
        recurrence: 'One-time Occurrence',
        type: 'MEDIUM'
    },
    {
        id: 3,
        title: 'Maintenance Day',
        recurrence: 'Quarterly Recurrence',
        type: 'ROUTINE'
    }
];
