export const FAQ_CATEGORIES = [
    { id: 'all', label: 'All Modules' },
    { id: 'hr', label: 'HR' },
    { id: 'fleet', label: 'Fleet' },
    { id: 'finance', label: 'Finance' },
    { id: 'htst', label: 'HTST' }
];

export const QUICK_NAVIGATION = [
    { id: 'hr-payroll', label: 'HR Payroll', icon: 'payroll' },
    { id: 'fleet-management', label: 'Fleet Management', icon: 'fleet' },
    { id: 'finance-expenses', label: 'Finance & Expenses', icon: 'finance' },
    { id: 'htst-support', label: 'HTST Tech Support', icon: 'htst' }
];

export const FAQ_DATA = [
    {
        id: 1,
        category: 'hr',
        module: 'Human Resources',
        question: 'How do I request an annual leave extension?',
        answer: 'To request an extension, navigate to the HR Dashboard > Leave Request. Select your existing approved leave and click the "Request Extension" button. All extensions must be submitted at least 48 hours before the original leave period concludes.',
        helpful: { yes: 0, no: 0 }
    },
    {
        id: 2,
        category: 'hr',
        module: 'Human Resources',
        question: 'When are payroll cycles processed?',
        answer: 'Payroll cycles are processed on the 25th of each month. If the 25th falls on a weekend or holiday, processing occurs on the last business day before that date. Direct deposits typically appear in employee accounts within 1-2 business days.',
        helpful: { yes: 0, no: 0 }
    },
    {
        id: 3,
        category: 'hr',
        module: 'Human Resources',
        question: 'How do I update my emergency contact information?',
        answer: 'Go to Employee Dashboard > My Profile > Personal Information. Click "Edit" next to Emergency Contacts and update the required fields. Changes are saved automatically and will be reflected in the system within 24 hours.',
        helpful: { yes: 0, no: 0 }
    },
    {
        id: 4,
        category: 'fleet',
        module: 'Fleet Management',
        question: 'How do I report a vehicle maintenance issue?',
        answer: 'Navigate to Fleet Management > Vehicle List, select your assigned vehicle, and click "Report Issue". Fill out the maintenance form with details about the problem. For critical safety issues, also contact the Fleet Manager immediately at ext. 4500.',
        helpful: { yes: 0, no: 0 }
    },
    {
        id: 5,
        category: 'fleet',
        module: 'Fleet Management',
        question: 'What is the procedure for fuel card replacement?',
        answer: 'If your fuel card is lost or damaged, report it immediately through Fleet Management > Fuel Cards > Report Lost/Damaged. A replacement card will be issued within 3-5 business days. The old card will be deactivated immediately for security.',
        helpful: { yes: 0, no: 0 }
    },
    {
        id: 6,
        category: 'fleet',
        module: 'Fleet Management',
        question: 'How do I schedule a vehicle inspection?',
        answer: 'Go to Fleet Management > Maintenance > Schedule Inspection. Select your vehicle and choose an available time slot. Inspections must be scheduled at least 48 hours in advance. You will receive a confirmation email with the appointment details.',
        helpful: { yes: 0, no: 0 }
    },
    {
        id: 7,
        category: 'finance',
        module: 'Finance & Expenses',
        question: 'What receipt formats are accepted for expense claims?',
        answer: 'We accept digital receipts in PDF, JPG, or PNG format. Physical receipts should be scanned or photographed clearly. All receipts must show the date, vendor name, items purchased, and total amount. Receipts older than 90 days may not be accepted.',
        helpful: { yes: 0, no: 0 }
    },
    {
        id: 8,
        category: 'finance',
        module: 'Finance & Expenses',
        question: 'How long does expense reimbursement take?',
        answer: 'Approved expense claims are typically processed within 5-7 business days. Reimbursements are included in the next payroll cycle. You can track the status of your claim in Finance > My Expenses > Claim History.',
        helpful: { yes: 0, no: 0 }
    },
    {
        id: 9,
        category: 'finance',
        module: 'Finance & Expenses',
        question: 'What is the maximum amount for a single expense claim?',
        answer: 'Individual expense claims up to $500 can be submitted through the standard process. Claims exceeding $500 require manager pre-approval and additional documentation. Contact the Finance department for claims over $2,000.',
        helpful: { yes: 0, no: 0 }
    },
    {
        id: 10,
        category: 'htst',
        module: 'HTST Tech Support',
        question: 'How do I reset my HTST system password?',
        answer: 'Click "Forgot Password" on the login screen and enter your registered email. You will receive a password reset link valid for 1 hour. If you don\'t receive the email, check your spam folder or contact IT support at support@company.com.',
        helpful: { yes: 0, no: 0 }
    },
    {
        id: 11,
        category: 'htst',
        module: 'HTST Tech Support',
        question: 'What are the system requirements for HTST operations?',
        answer: 'HTST requires a modern web browser (Chrome 90+, Firefox 88+, Safari 14+, or Edge 90+). Minimum 4GB RAM and stable internet connection (5 Mbps+) are recommended. Mobile access is available through our iOS and Android apps.',
        helpful: { yes: 0, no: 0 }
    },
    {
        id: 12,
        category: 'htst',
        module: 'HTST Tech Support',
        question: 'How do I report a temperature deviation alert?',
        answer: 'Temperature alerts are automatically logged in the system. To manually report a deviation, go to HTST Operations > Dashboard > Critical Issues and click "Report Deviation". Include the vehicle ID, time, and temperature reading. Critical deviations (>7°F) trigger automatic notifications to supervisors.',
        helpful: { yes: 0, no: 0 }
    }
];
