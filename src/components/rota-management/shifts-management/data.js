
export const initialShifts = [
    {
        id: 1,
        employeeId: 'e1',
        employeeName: 'Olivia Rhye',
        role: 'Shift Supervisor',
        startTime: '09:00',
        endTime: '17:00',
        date: '2025-12-23',
        type: 'opening',
        color: '#10b981' // emerald-500
    },
    {
        id: 2,
        employeeId: 'e2',
        employeeName: 'Phoenix Baker',
        role: 'Lead Technician',
        startTime: '14:00',
        endTime: '22:00',
        date: '2025-12-24',
        type: 'closing',
        color: '#f59e0b' // amber-500
    },
    {
        id: 3,
        employeeId: 'e1',
        employeeName: 'Olivia Rhye',
        role: 'Shift Supervisor',
        startTime: '09:00',
        endTime: '17:00',
        date: '2025-12-24',
        type: 'opening',
        color: '#10b981'
    }
];

export const shiftColors = [
    { label: 'Green (Opening)', value: '#10b981' },
    { label: 'Amber (Closing)', value: '#f59e0b' },
    { label: 'Blue (Mid)', value: '#3b82f6' },
    { label: 'Red (Urgent)', value: '#ef4444' }
];
