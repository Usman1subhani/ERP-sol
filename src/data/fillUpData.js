
export const fillUpData = [
    {
        id: '1',
        date: 'Oct 24, 2023 08:30 AM',
        vehicle: 'Ford Transit • LX-829',
        driver: 'James Wilson',
        station: 'Shell Station 42',
        stationType: 'Diesel • Card ****4291',
        qty: 45.5,
        cost: 89.50,
        efficiency: '9.2 L/100km',
        target: 9.5,
        status: 'Good'
    },
    {
        id: '2',
        date: 'Oct 23, 2023 05:15 PM',
        vehicle: 'Merc Sprinter • VN-201',
        driver: 'Sarah Connor',
        station: 'BP Connect',
        stationType: 'Diesel • Card ****1102',
        qty: 62.0,
        cost: 112.40,
        efficiency: '14.5 L/100km',
        target: 11.0,
        status: 'Poor'
    },
    {
        id: '3',
        date: 'Oct 22, 2023 11:45 AM',
        vehicle: 'Ford Transit • LX-900',
        driver: 'Mike Ross',
        station: 'Chevron West',
        stationType: 'Diesel • Card ****4291',
        qty: 40.0,
        cost: 78.00,
        efficiency: '10.1 L/100km',
        target: 9.5,
        status: 'Average'
    },
    {
        id: '4',
        date: 'Oct 21, 2023 09:10 AM',
        vehicle: 'Toyota Camry • SD-101',
        driver: 'Executive Pool',
        station: 'Esso City',
        stationType: 'Petrol • Card ****0099',
        qty: 35.0,
        cost: 52.50,
        efficiency: '7.2 L/100km',
        target: 7.5,
        status: 'Good'
    },
    {
        id: '5',
        date: 'Oct 20, 2023 02:30 PM',
        vehicle: 'Ford Transit • LX-829',
        driver: 'James Wilson',
        station: 'Shell Highway',
        stationType: 'Diesel • Card ****4291',
        qty: 42.0,
        cost: 84.00,
        efficiency: '9.4 L/100km',
        target: 9.5,
        status: 'Good'
    }
];

export const abnormalUsageData = [
    {
        id: 1,
        vehicle: 'Merc Sprinter • VN-201',
        alert: 'Consumption +25% above avg over last 3 fill-ups.',
        type: 'critical',
        action: 'Investigate'
    },
    {
        id: 2,
        title: 'Frequent Stops',
        description: 'Driver James Wilson logged 3 stops in 4 hours.',
        type: 'info'
    },
    {
        id: 3,
        title: 'Efficiency Tip',
        description: 'Switch vehicle LX-900 to Route B to save approx. $45/week based on current fuel prices.',
        type: 'tip'
    }
];
