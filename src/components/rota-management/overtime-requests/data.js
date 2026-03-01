
import EMPLOYEES from '../../../data/employees';

export const overtimeRequests = [
    {
        id: 'ov1',
        employeeId: 'EMP-2045', // Sarah Jenkins
        date: '2025-12-24',
        duration: 4.5, // hours
        reason: 'Project Deadline - Q4 Rush',
        supervisorId: 'EMP-2046', // Michael Chen
        status: 'approved',
    },
    {
        id: 'ov2',
        employeeId: 'EMP-1890', // Emily Davis
        date: '2025-12-22',
        duration: 2.5,
        reason: 'Staff Shortage - Urgent Call',
        supervisorId: 'EMP-2045', // Sarah Jenkins
        status: 'pending',
    },
    {
        id: 'ov3',
        employeeId: 'EMP-2100', // David Kim
        date: '2025-12-20',
        duration: 1.0,
        reason: 'System Maintenance',
        supervisorId: 'EMP-2045', // Sarah Jenkins
        status: 'approved',
    },
    {
        id: 'ov4',
        employeeId: 'EMP-1901', // Jessica Lee
        date: '2025-12-15',
        duration: 3.0,
        reason: 'Inventory Count',
        supervisorId: 'EMP-2046', // Michael Chen
        status: 'denied',
    },
    {
        id: 'ov5',
        employeeId: 'EMP-2205', // James Wilson
        date: '2025-12-25',
        duration: 5.0,
        reason: 'Holiday Shift Cover',
        supervisorId: 'EMP-2150', // Christopher Jackson
        status: 'pending',
    },
    {
        id: 'ov6',
        employeeId: 'EMP-2046', // Michael Chen
        date: '2025-12-10',
        duration: 2.0,
        reason: 'Equipment Repair',
        supervisorId: 'EMP-2045', // Sarah Jenkins
        status: 'approved',
    },
    {
        id: 'ov7',
        employeeId: 'EMP-2045', // Sarah Jenkins
        date: '2025-11-28',
        duration: 4.0,
        reason: 'Previous Month Work',
        supervisorId: 'EMP-2046', // Michael Chen
        status: 'approved',
    }
];

// Helper to hydrate requests with employee data
export const getHydratedOvertimeRequests = () => {
    return overtimeRequests.map(req => {
        const employee = EMPLOYEES.find(e => e.id === req.employeeId) || {};
        const supervisor = EMPLOYEES.find(e => e.id === req.supervisorId) || {};
        return {
            ...req,
            employee,
            supervisor
        };
    });
};
