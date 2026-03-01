export const notificationsData = {
    criticalAlerts: [
        { id: 1, label: 'Email Notification', type: 'email', enabled: true },
        { id: 2, label: 'In-app Notification', type: 'in-app', enabled: true }
    ],
    workflowTriggers: [
        { id: 3, label: 'Email Notification', type: 'email', enabled: false },
        { id: 4, label: 'In-app Notification', type: 'in-app', enabled: true }
    ]
};

export const appEventsData = [
    { id: 1, label: 'Auto-Data Backup', frequency: 'EVERY 24H', color: 'green' },
    { id: 2, label: 'Audit Log Rotation', frequency: 'MONTHLY', color: 'blue' },
    { id: 3, label: 'Session Timeout Clear', frequency: 'HOURLY', color: 'orange' }
];

export const platformsData = [
    {
        id: 1,
        title: 'Web Application',
        subtitle: 'Global enterprise portal',
        status: 'ENABLED',
        icon: 'web'
    },
    {
        id: 2,
        title: 'Mobile App (iOS/Android)',
        subtitle: 'Native field access',
        status: 'ENABLED',
        icon: 'mobile'
    },
    {
        id: 3,
        title: 'Legacy Admin Console',
        subtitle: 'v1.0 restricted tools',
        status: 'DISABLED',
        icon: 'legacy'
    }
];

export const privacyDocumentsData = [
    {
        id: 1,
        name: 'Global Privacy Policy',
        platform: 'WEB',
        version: 'v2.4.1',
        platformColor: 'blue'
    },
    {
        id: 2,
        name: 'Mobile Terms of Use',
        platform: 'MOBILE',
        version: 'v1.8.0',
        platformColor: 'purple'
    },
    {
        id: 3,
        name: 'Employee Data Addendum',
        platform: 'ALL',
        version: 'v3.0.2',
        platformColor: 'gray'
    }
];
