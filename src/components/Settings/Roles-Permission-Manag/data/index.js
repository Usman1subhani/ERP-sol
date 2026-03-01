export const rolesData = [
    { id: 1, name: 'Administrator', icon: 'admin' },
    { id: 2, name: 'Fleet Operator', icon: 'fleet' },
    { id: 3, name: 'Logistics Specialist', icon: 'logistics' },
    { id: 4, name: 'HR Manager', icon: 'hr' },
    { id: 5, name: 'Finance Auditor', icon: 'finance' }
];

export const modulesData = [
    {
        id: 'finance',
        name: 'Finance Module',
        icon: 'finance',
        color: 'green',
        permissions: [
            {
                id: 'p1',
                title: 'Invoicing & Billing',
                description: 'Generate customer invoices and payment links',
                view: true,
                create: true,
                edit: true,
                delete: false
            },
            {
                id: 'p2',
                title: 'General Ledger',
                description: 'Access core accounting journals and balances',
                view: true,
                create: false,
                edit: false,
                delete: false
            },
            {
                id: 'p3',
                title: 'Payroll Processing',
                description: 'Approve and disburse employee salaries',
                view: true,
                create: true,
                edit: true,
                delete: true
            }
        ]
    },
    {
        id: 'fleet',
        name: 'Fleet Module',
        icon: 'fleet',
        color: 'orange',
        permissions: [
            {
                id: 'p4',
                title: 'Live GPS Tracking',
                description: 'Monitor vehicle positions in real-time',
                view: true,
                create: null, // N/A
                edit: null,
                delete: null
            },
            {
                id: 'p5',
                title: 'Fuel Management',
                description: 'Authorize fuel card limits and view logs',
                view: true,
                create: true,
                edit: true,
                delete: false
            }
        ]
    }
];
