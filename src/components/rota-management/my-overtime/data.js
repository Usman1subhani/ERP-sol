
export const myOvertimeRequests = [
    {
        id: 'mov1',
        date: '2025-12-24',
        duration: 4.5, // hours
        reason: 'Project Deadline - Q4 Rush',
        status: 'approved',
    },
    {
        id: 'mov2',
        date: '2025-12-20',
        duration: 1.0,
        reason: 'System Maintenance',
        status: 'approved',
    },
    {
        id: 'mov3',
        date: '2025-12-15',
        duration: 3.0,
        reason: 'Inventory Count',
        status: 'denied',
    },
    {
        id: 'mov4',
        date: '2025-12-25',
        duration: 5.0,
        reason: 'Holiday Shift Cover',
        status: 'pending',
    }
];

export const getMyOvertimeStats = () => {
    // Calculating stats from requests for demonstration
    // In a real app, this might come from a separate endpoint or reduced from the list
    const totalHours = myOvertimeRequests.reduce((acc, curr) => acc + curr.duration, 0);
    const totalCount = myOvertimeRequests.length;

    const pendingReqs = myOvertimeRequests.filter(r => r.status === 'pending');
    const pendingHours = pendingReqs.reduce((acc, curr) => acc + curr.duration, 0);

    const rejectedReqs = myOvertimeRequests.filter(r => r.status === 'denied');
    const rejectedHours = rejectedReqs.reduce((acc, curr) => acc + curr.duration, 0);

    return {
        totalHours,
        totalCount,
        pendingHours,
        pendingCount: pendingReqs.length,
        rejectedHours,
        rejectedCount: rejectedReqs.length
    };
};
