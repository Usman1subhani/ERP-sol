export const MI_STATS = [
    {
        title: 'Overall Compliance',
        value: '96.5%',
        change: '1.2%',
        type: 'compliance',
        color: '#2563eb'
    },
    {
        title: 'Expiring (30 Days)',
        value: '12',
        subtitle: '7 Drivers, 3 Vehicles, 2 PAs',
        label: 'Needs Review',
        type: 'expiring',
        color: '#d97706'
    },
    {
        title: 'Non-Compliant (Expired)',
        value: '5',
        subtitle: 'Entities suspended from operations',
        label: 'Action Required',
        type: 'non-compliant',
        color: '#dc2626'
    },
    {
        title: 'Missing Documents',
        value: '3',
        subtitle: 'Pending upload from HR module',
        label: 'New Onboarding',
        type: 'missing',
        color: '#7c3aed'
    }
];

export const MI_DATA = {
    drivers: [
        { id: 'DRV-89', name: 'John Anderson', docType: 'CDL License (Class A)', tier: 'Compliance Tier 1', ref: 'CDL-8839201', expiry: 'Oct 14, 2023', status: 'Expired', img: 'https://mui.com/static/images/avatar/1.jpg' },
        { id: 'DRV-112', name: 'Sarah Jenkins', docType: 'Hazmat Certification', tier: 'Specialized', ref: 'HZM-22190', expiry: 'Nov 15, 2023', status: 'Expiring', img: 'https://mui.com/static/images/avatar/2.jpg' },
        { id: 'DRV-45', name: 'Michael Chen', docType: 'Medical Certificate', tier: 'Standard', ref: 'MED-2023-X', expiry: 'Mar 10, 2025', status: 'Valid', img: 'https://mui.com/static/images/avatar/3.jpg' },
        { id: 'DRV-01', name: 'Robert Fox', docType: 'CDL License (Class A)', tier: 'Compliance Tier 1', ref: 'CDL-1129384', expiry: 'Jun 15, 2028', status: 'Valid', img: 'https://mui.com/static/images/avatar/4.jpg' },
        { id: 'DRV-99', name: 'Lisa Wong', docType: 'Background Check', tier: 'HR Requirement', ref: 'BGC-2021-99', expiry: 'Aug 20, 2023', status: 'Expired', img: 'https://mui.com/static/images/avatar/5.jpg' },
        { id: 'DRV-56', name: 'David Miller', docType: 'CDL License (Class B)', tier: 'Compliance Tier 2', ref: 'CDL-445566', expiry: 'Dec 05, 2024', status: 'Valid', img: 'https://mui.com/static/images/avatar/6.jpg' },
        { id: 'DRV-77', name: 'Emma Wilson', docType: 'First Aid Training', tier: 'Safety', ref: 'FA-778899', expiry: 'Jan 12, 2024', status: 'Expiring', img: 'https://mui.com/static/images/avatar/7.jpg' },
        { id: 'DRV-22', name: 'James Brown', docType: 'DBS Check', tier: 'Compliance', ref: 'DBS-112233', expiry: 'Sep 30, 2025', status: 'Valid', img: 'https://mui.com/static/images/avatar/8.jpg' }
    ],
    vehicles: [
        { id: 'VEH-402', name: 'Bus #402', docType: 'MOT Certificate', tier: 'Annual Inspection', ref: 'MOT-402-23', expiry: 'Oct 20, 2023', status: 'Expired', img: null },
        { id: 'VEH-110', name: 'Van #110', docType: 'Insurance Policy', tier: 'Commercial', ref: 'INS-110-V', expiry: 'Nov 10, 2023', status: 'Expiring', img: null },
        { id: 'VEH-305', name: 'Bus #305', docType: 'Road Tax', tier: 'Regulatory', ref: 'TAX-305-X', expiry: 'Mar 15, 2025', status: 'Valid', img: null },
        { id: 'VEH-412', name: 'Bus #412', docType: 'Service Manual', tier: 'Maintenance', ref: 'SRV-412-A', expiry: 'Jun 20, 2024', status: 'Valid', img: null },
        { id: 'VEH-008', name: 'Bus #008', docType: 'Tachograph Calib.', tier: 'Regulatory', ref: 'TACO-008', expiry: 'Aug 15, 2023', status: 'Expired', img: null },
        { id: 'VEH-202', name: 'Bus #202', docType: 'Lifting Equip. Cert', tier: 'Safety', ref: 'LOLER-202', expiry: 'Dec 12, 2024', status: 'Valid', img: null },
        { id: 'VEH-015', name: 'Van #015', docType: 'Emissions Test', tier: 'Environmental', ref: 'EMT-015', expiry: 'Jan 05, 2024', status: 'Expiring', img: null },
        { id: 'VEH-102', name: 'Bus #102', docType: 'Speed Limiter', tier: 'Safety', ref: 'SPD-102', expiry: 'Jul 22, 2025', status: 'Valid', img: null }
    ],
    pas: [
        { id: 'PA-012', name: 'Alice Thompson', docType: 'DBS Disclosure', tier: 'Child Safety', ref: 'DBS-012-P', expiry: 'Oct 05, 2023', status: 'Expired', img: 'https://mui.com/static/images/avatar/9.jpg' },
        { id: 'PA-045', name: 'Bob Harris', docType: 'First Aid (Child)', tier: 'Medical', ref: 'FAC-045', expiry: 'Nov 01, 2023', status: 'Expiring', img: 'https://mui.com/static/images/avatar/10.jpg' },
        { id: 'PA-078', name: 'Charlie Davis', docType: 'Safeguarding L2', tier: 'Mandatory', ref: 'SFG-078', expiry: 'Mar 20, 2025', status: 'Valid', img: 'https://mui.com/static/images/avatar/11.jpg' },
        { id: 'PA-099', name: 'Diana Prince', docType: 'ID Badging', tier: 'Operations', ref: 'ID-099-DP', expiry: 'Jun 10, 2024', status: 'Valid', img: 'https://mui.com/static/images/avatar/12.jpg' },
        { id: 'PA-102', name: 'Edward Norton', docType: 'Training Cert.', tier: 'Internal', ref: 'TR-102-EN', expiry: 'Aug 12, 2023', status: 'Expired', img: 'https://mui.com/static/images/avatar/13.jpg' },
        { id: 'PA-201', name: 'Fiona Apple', docType: 'Manual Handling', tier: 'Health & Safety', ref: 'MH-201-FA', expiry: 'Dec 22, 2024', status: 'Valid', img: 'https://mui.com/static/images/avatar/14.jpg' },
        { id: 'PA-303', name: 'George Lucas', docType: 'Accessibility Cert.', tier: 'Inclusion', ref: 'ACC-303', expiry: 'Jan 15, 2024', status: 'Expiring', img: 'https://mui.com/static/images/avatar/15.jpg' },
        { id: 'PA-404', name: 'Hannah Montana', docType: 'Bus Chaperone Cert.', tier: 'Specialist', ref: 'BUS-404-HM', expiry: 'May 30, 2025', status: 'Valid', img: 'https://mui.com/static/images/avatar/16.jpg' }
    ]
};

export const MI_ALERTS = [
    { id: 1, title: 'Drivers License Expired', message: 'John Anderson\'s license expired 4 days ago. Vehicle assignment suspended.', type: 'error', action: 'Send Urgent Reminder' },
    { id: 2, title: 'Upcoming MOT (Vehicle)', message: 'Vehicle VH-882 MOT expires in 5 days. Schedule maintenance.', type: 'warning', action: 'Book Service' },
    { id: 3, title: 'Hazmat Cert Renewal', message: 'Sarah Jenkins cert expires in 2 weeks.', type: 'warning', action: null }
];
