
export const fleetStatsData = [
    {
        title: 'Vehicles',
        primaryValue: '142',
        tagLabel: '+2 new',
        color: '#2196f3',
        footerType: 'tag',
        iconPrimary: 'DirectionsCarIcon'
    },
    {
        title: 'Active',
        primaryValue: '118',
        tagLabel: '83% util',
        color: '#00c853',
        footerType: 'tag',
        iconPrimary: 'CheckCircleOutlinedIcon'
    },
    {
        title: 'Maintenance',
        primaryValue: '8',
        tagLabel: 'Requires attn.',
        color: '#f44336',
        footerType: 'tag',
        iconPrimary: 'BuildOutlinedIcon'
    },
    {
        title: 'Fuel Cost',
        primaryValue: '$24.5k',
        tagLabel: '1.5%',
        color: '#673ab7',
        footerType: 'tag',
        iconPrimary: 'AttachMoneyIcon'
    },
    {
        title: 'Avg Cons.',
        primaryValue: '12.5 L/100km',
        tagLabel: '0.2%',
        color: '#00bcd4',
        footerType: 'tag',
        iconPrimary: 'LocalGasStationOutlinedIcon'
    },
    {
        title: 'Distance',
        primaryValue: '45.2k km',
        tagLabel: '8%',
        color: '#2196f3',
        footerType: 'tag',
        iconPrimary: 'TimelineIcon'
    }
];

export const fuelConsumptionTrend = {
    daily: [40, 60, 45, 80, 50, 70, 65],
    weekly: [350, 420, 380, 500],
    monthly: [1500, 1800, 1650, 2000, 1900, 2100]
};

export const costTrend = {
    daily: [2000, 2500, 2200, 3000, 2400, 2800, 2600],
    weekly: [15000, 18000, 16000, 20000],
    monthly: [60000, 75000, 68000, 85000, 80000, 90000]
};

export const utilizationData = [
    { name: 'Active', value: 118, color: '#00c853' },
    { name: 'Maint.', value: 8, color: '#ff9800' },
    { name: 'Idle', value: 16, color: '#9e9e9e' }
];

export const topConsumers = [
    { name: 'Truck #402', value: 420, color: '#f44336' },
    { name: 'Van #105', value: 380, color: '#ff9800' },
    { name: 'Truck #405', value: 310, color: '#2196f3' },
    { name: 'Usman #022', value: 340, color: '#00c853' },
    { name: 'Sedan #022', value: 240, color: '#00c853' },
    { name: 'Van #108', value: 290, color: '#27ae60' },
    { name: 'Sam #108', value: 190, color: '#27ae60' }
];

export const criticalAlerts = [
    {
        id: 1,
        title: 'Abnormal Consumption',
        subtitle: 'Truck #402 - 35% above avg.',
        time: '2h ago',
        type: 'critical',
        color: '#f44336'
    },
    {
        id: 2,
        title: 'Maintenance Due',
        subtitle: 'Van #105 - 500km overdue',
        time: '5h ago',
        type: 'warning',
        color: '#ff9800'
    },
    {
        id: 3,
        title: 'Expired Fuel Card',
        subtitle: 'Card ending **4402 (Driver: Mike)',
        time: '1d ago',
        type: 'critical',
        color: '#f44336'
    },
    {
        id: 4,
        title: 'Missing Fuel Log',
        subtitle: 'Sedan #022 - Detected fill-up',
        time: '2d ago',
        type: 'info',
        color: '#2196f3'
    }
];
