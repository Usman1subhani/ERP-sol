import MonitorHeartIcon from '@mui/icons-material/MonitorHeart';
import AssignmentTwoToneIcon from '@mui/icons-material/AssignmentTwoTone';
import EngineeringTwoToneIcon from '@mui/icons-material/EngineeringTwoTone';
import AssessmentIcon from '@mui/icons-material/Assessment';
import SpeedIcon from '@mui/icons-material/Speed';
import TimerIcon from '@mui/icons-material/Timer';
import ErrorIcon from '@mui/icons-material/Error';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import FolderSpecialIcon from '@mui/icons-material/FolderSpecial';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import AssignmentLateIcon from '@mui/icons-material/AssignmentLate';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import SettingsSuggestIcon from '@mui/icons-material/SettingsSuggest';
import BuildIcon from '@mui/icons-material/Build';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';

export const fleetStats = [
    {
        title: 'Total Fleet',
        primaryValue: '142',
        secondaryValue: 'Vehicles',
        footerType: 'tag',
        tagLabel: '+2% vs last mo',
        color: '#2196f3', // blue
        iconPrimary: DirectionsCarIcon
    },
    {
        title: 'Operational Rate',
        primaryValue: '83%',
        secondaryValue: 'of total fleet',
        footerType: 'tag',
        tagLabel: '+5% vs last mo',
        color: '#4caf50', // green
        iconPrimary: SettingsSuggestIcon
    },
    {
        title: 'Maintenance Due',
        primaryValue: '8',
        secondaryValue: 'Pending tasks',
        footerType: 'tag',
        tagLabel: '2 new today',
        color: '#ff9800', // orange
        iconPrimary: BuildIcon
    },
    {
        title: 'Critical Alerts',
        primaryValue: '3',
        secondaryValue: 'Action Required',
        footerType: 'tag',
        tagLabel: 'Immediate Attention',
        color: '#f44336', // red
        iconPrimary: NotificationsActiveIcon
    }
];

export const FLEET_STATUS_DATA = [
    { name: 'Operational', value: 92, percentage: '65%', color: '#2196f3', count: '92 Vehicles' },
    { name: 'Maintenance', value: 28, percentage: '20%', color: '#ff9800', count: '28 Vehicles' },
    { name: 'In Repair', value: 10, percentage: '7%', color: '#f44336', count: '10 Vehicles' },
    { name: 'Retired', value: 12, percentage: '8%', color: '#9e9e9e', count: '12 Vehicles' }
];

export const CRITICAL_ALERTS = [
    {
        id: 1,
        title: 'Engine Failure - V-402',
        description: 'Reported 20 mins ago by Driver',
        type: 'error',
        vehicleId: 'V-402'
    },
    {
        id: 2,
        title: 'Insurance Expired - V-119',
        description: 'Expired yesterday. Do not dispatch.',
        type: 'warning',
        vehicleId: 'V-119'
    }
];

export const UPCOMING_INSPECTIONS_DASHBOARD = [
    {
        vehicle: 'Ford Transit #204',
        type: 'Annual Safety',
        dueDate: 'Tomorrow',
        status: 'Scheduled',
        color: 'warning'
    },
    {
        vehicle: 'Volvo FH16 #301',
        type: 'Brake Check',
        dueDate: 'Oct 24, 2025',
        status: 'Pending',
        color: 'info'
    },
    {
        vehicle: 'Mercedes Sprinter #105',
        type: 'Oil Change',
        dueDate: 'Oct 26, 2025',
        status: 'Pending',
        color: 'info'
    }
];

const VEHICLES = [
    {
        id: 'V-1001',
        name: 'Ford F-150 Lightning',
        model: 'Full-size Pickup',
        registration: 'ABC-1234',
        img: 'https://images.unsplash.com/photo-1621932953912-0b6dcdbbd25d?q=80&w=600&auto=format&fit=crop',
        type: 'Pickup',
        assignedDriver: {
            name: 'John Doe',
            img: 'https://i.pravatar.cc/150?img=11',
            role: 'Senior Technician',
            joined: 'Oct 12, 2022',
            project: 'Downtown Infra Phase 2'
        },
        status: 'Active',
        lastService: 'Feb 10, 2025',
        basicInfo: {
            make: 'Ford',
            model: 'F-150 Lightning',
            year: '2022',
            vin: '1FTHF6R1...5236',
            color: 'Oxford White',
            class: 'Full-size Pickup'
        },
        engineFuel: {
            engineType: 'Dual eMotor (Front/Rear)',
            transmission: 'Single-Speed Automatic',
            fuelType: 'Electric (BEV)',
            batteryCapacity: '131.0 kWh',
            driveType: 'All-Wheel Drive (AWD)',
            efficiency: '78 City / 61 Hwy'
        },
        ownership: {
            licensePlate: 'ABC-1234',
            ownershipType: 'Company Owned',
            purchaseDate: 'Jan 15, 2022',
            registrationExpiry: 'Jan 15, 2025',
            warrantyStatus: 'Active (5 Year / 60,000 Miles)',
            daysLeft: 284
        },
        operational: {
            odometer: '12,450 mi',
            fuelLevel: '82%',
            lastUpdated: 'Today, 10:42 AM'
        },
        maintenanceHistory: [
            {
                id: 'MT-101',
                serviceType: { main: 'Routine Inspection', sub: '5,000 mile checkup' },
                dueDate: 'Oct 24, 2025',
                serviceDate: 'Oct 12, 2025',
                vendor: { name: 'QuickFix Auto', initials: 'QA' },
                cost: '$150.00',
                status: 'Scheduled',
                odometer: '12,450 mi',
                description: 'Standard 5,000-mile routine maintenance and multi-point inspection.',
                details: [
                    { name: 'Oil & Filter Change', status: 'Passed' },
                    { name: 'Tire Rotation', status: 'Passed' },
                    { name: 'Brake Fluid Level', status: 'Passed' }
                ],
                attachments: [{ name: 'Invoice_QA101.pdf', size: '1.2 MB' }]
            },
            {
                id: 'MH-1001-1',
                serviceType: { main: 'Routine', sub: 'Tire Rotation & Alignment Check' },
                dueDate: 'Feb 10, 2025',
                serviceDate: 'Feb 10, 2025',
                vendor: { name: 'Fleet Services', initials: 'FS' },
                cost: '$120.00',
                status: 'Completed',
                odometer: '15,200 mi',
                description: 'Tire rotation and computerized wheel alignment for improved handling.',
                details: [
                    { name: 'Front Alignment', status: 'Passed' },
                    { name: 'Rear Alignment', status: 'Passed' },
                    { name: 'Tire Pressure Adjustment', status: 'Passed' }
                ]
            }
        ],
        inspections: [
            {
                id: 'INSP-101',
                date: 'Oct 24, 2025',
                type: 'Daily Safety Check',
                status: 'Overdue',
                inspector: { name: 'J. Doe', initials: 'JD', img: 'https://i.pravatar.cc/150?img=11' },
                odometer: '12,400 mi',
                description: 'Full safety inspection before long-haul assignment.',
                findings: {
                    exterior: [
                        { name: 'Headlights & Signals', status: 'Passed', notes: 'Check high/low beams' },
                        { name: 'Tire Tread Depth', status: 'Failed', value: '2/32 inch', notes: 'Minimum 4/32 inch required', photo: 'https://images.unsplash.com/photo-1578509335552-644783457582?q=80&w=200&auto=format&fit=crop' },
                        { name: 'Windshield & Wipers', status: 'Passed', notes: 'Check for cracks' }
                    ]
                },
                attachments: [{ name: 'Inspection_Cert_882.pdf', size: '1.2 MB' }]
            }
        ],
        serviceHistory: [
            { id: 1, date: 'Feb 20, 2025', type: 'Full Wash', provider: 'Speedy Wash', cost: '$25.00' },
            { id: 2, date: 'Jan 15, 2025', type: 'Carpet Cleaning', provider: 'Auto Spa', cost: '$40.00' }
        ],
        documents: [
            { id: 'DOC-1001', title: 'Registration_Ford_F150.pdf', type: 'Registration', size: '1.2 MB', uploader: 'Admin', issueDate: 'Jan 15, 2022', expiryDate: 'Jan 15, 2025', status: 'Active' },
            { id: 'DOC-1002', title: 'Insurance_AIG_2025.pdf', type: 'Insurance', size: '2.5 MB', uploader: 'J. Doe', issueDate: 'Feb 01, 2025', expiryDate: 'Feb 01, 2025', status: 'Active' }
        ]
    },
    {
        id: 'V-1002',
        name: 'Toyota Hiace',
        model: 'Full-size Van',
        registration: 'KA-592-XK',
        img: 'https://images.unsplash.com/photo-1559416523-140ddc3d238c?q=80&w=600&auto=format&fit=crop',
        type: 'Hiace Van',
        assignedDriver: {
            name: 'Robert Wilson',
            img: 'https://i.pravatar.cc/150?img=12',
            role: 'Logistics Lead',
            joined: 'Mar 15, 2021',
            project: 'Zone A Delivery'
        },
        status: 'In Service',
        lastService: 'Nov 02, 2025',
        basicInfo: {
            make: 'Toyota',
            model: 'Hiace',
            year: '2025',
            vin: '5TBRS3F1...9902',
            color: 'Silver Metallic',
            class: 'Commercial Van'
        },
        engineFuel: {
            engineType: '2.8L Turbo Diesel',
            transmission: '6-Speed Automatic',
            fuelType: 'Diesel',
            batteryCapacity: '12V 80Ah',
            driveType: 'RWD',
            efficiency: '9.2 L/100km'
        },
        ownership: {
            licensePlate: 'KA-592-XK',
            ownershipType: 'Leased',
            purchaseDate: 'Apr 20, 2025',
            registrationExpiry: 'Apr 20, 2025',
            warrantyStatus: 'Active (3 Year / 100k km)',
            daysLeft: 45
        },
        operational: {
            odometer: '45,200 km',
            fuelLevel: '65%',
            lastUpdated: 'Today, 11:30 AM'
        },
        maintenanceHistory: [
            {
                id: 'MH-1002-1',
                serviceType: { main: 'Oil Change', sub: 'Synthetic Oil & Filter' },
                dueDate: 'Jan 12, 2025',
                serviceDate: 'Jan 05, 2025',
                vendor: { name: 'Toyota Service', initials: 'TS' },
                cost: '$180.00',
                status: 'Completed',
                odometer: '45,200 km',
                description: 'Full synthetic oil change including filter replacement.',
                details: [{ name: 'Oil Filter Replacement', status: 'Passed' }]
            },
            {
                id: 'MH-1002-2',
                serviceType: { main: 'Brake Service', sub: 'Brake Pad Replacement' },
                dueDate: 'Sep 20, 2025',
                serviceDate: 'Sep 15, 2025',
                vendor: { name: 'Master Brakes', initials: 'MB' },
                cost: '$320.00',
                status: 'Completed',
                odometer: '41,150 km',
                description: 'Front and rear brake pad replacement with OEM parts.',
                details: [{ name: 'Front Pads', status: 'Passed' }, { name: 'Rear Pads', status: 'Passed' }]
            }
        ],
        inspections: [
            {
                id: 'INSP-103',
                date: 'Oct 26, 2025',
                type: 'Annual Inspection',
                status: 'Active',
                progress: 45,
                inspector: { name: 'M. Smith', initials: 'MS', img: 'https://i.pravatar.cc/150?img=32' },
                odometer: '38,900 km',
                description: 'Detailed annual safety and emissions certification.',
                findings: {
                    exterior: [
                        { name: 'Headlights & Signals', status: 'Passed', notes: 'Check high/low beams' },
                        { name: 'Tire Tread Depth', status: 'Pending', notes: 'Waiting for gauge' }
                    ]
                }
            }
        ],
        serviceHistory: [
            { id: 1, date: 'Feb 01, 2025', type: 'Deep Cleaning', provider: 'Van Clean Pro', cost: '$75.00' },
            { id: 2, date: 'Nov 10, 2025', type: 'Interior Detail', provider: 'Mobile Detailers', cost: '$120.00' }
        ],
        documents: [
            { id: 'DOC-1003', title: 'Lease_Agreement_V1002.pdf', type: 'Registration', size: '3.1 MB', uploader: 'Admin', issueDate: 'Apr 20, 2025', expiryDate: 'Apr 20, 2025', status: 'Expiring Soon' },
            { id: 'DOC-1004', title: 'Insurance_Certificate_KA.pdf', type: 'Insurance', size: '1.8 MB', uploader: 'Mike T.', issueDate: 'Apr 25, 2025', expiryDate: 'Apr 25, 2025', status: 'Expired' }
        ]
    },
    {
        id: 'V-1004',
        name: 'Suzuki Bolan',
        model: 'Micro Van',
        registration: 'NY-221-LP',
        img: 'https://images.unsplash.com/photo-1517524008410-b44c6059fd93?q=80&w=600&auto=format&fit=crop',
        type: 'Bolan Car',
        assignedDriver: {
            name: 'Mike Ross',
            img: 'https://i.pravatar.cc/150?img=13',
            role: 'Junior Technician',
            joined: 'Jan 05, 2025',
            project: 'City Maintenance'
        },
        status: 'Active',
        lastService: 'Dec 15, 2025',
        basicInfo: {
            make: 'Suzuki',
            model: 'Bolan',
            year: '2020',
            vin: '4BTHX2R...8891',
            color: 'White',
            class: 'Mini Consumer'
        },
        engineFuel: {
            engineType: '800cc',
            transmission: 'Manual',
            fuelType: 'Petrol',
            batteryCapacity: '12V 45Ah',
            driveType: 'RWD',
            efficiency: '12 km/L'
        },
        ownership: {
            licensePlate: 'NY-221-LP',
            ownershipType: 'Company Owned',
            purchaseDate: 'Feb 12, 2020',
            registrationExpiry: 'Feb 12, 2025',
            warrantyStatus: 'Expired',
            daysLeft: 0
        },
        operational: {
            odometer: '85,000 km',
            fuelLevel: '30%',
            lastUpdated: 'Yesterday, 05:00 PM'
        },
        maintenanceHistory: [
            {
                id: 'MH-1004-1',
                serviceType: { main: 'Routine', sub: 'Oil Change & Tune-up' },
                dueDate: 'Dec 15, 2025',
                serviceDate: 'Dec 15, 2025',
                vendor: { name: 'Local Garage', initials: 'LG' },
                cost: '$95.00',
                status: 'Completed',
                odometer: '85,000 km',
                description: 'Standard mileage-based engine maintenance.',
                details: [{ name: 'Engine Tune-up', status: 'Passed' }]
            },
            {
                id: 'MH-1004-2',
                serviceType: { main: 'Repair', sub: 'Clutch Replacement' },
                dueDate: 'Aug 20, 2025',
                serviceDate: 'Aug 22, 2025',
                vendor: { name: 'Transmission Pro', initials: 'TP' },
                cost: '$420.00',
                status: 'Completed',
                odometer: '78,400 km',
                description: 'Replacement of worn clutch disc and pressure plate.',
                details: [{ name: 'Clutch Disc', status: 'Passed' }]
            }
        ],
        inspections: [
            {
                id: 'INSP-104',
                date: 'Oct 25, 2025',
                type: 'Pre-Trip Check',
                status: 'Passed',
                inspector: { name: 'A. Lee', initials: 'AL', img: 'https://i.pravatar.cc/150?img=25' },
                odometer: '82,100 km',
                description: 'Standard pre-deployment inspection protocol.',
                findings: { interior: [{ name: 'Seatbelts', status: 'Passed' }] }
            }
        ],
        serviceHistory: [
            { id: 1, date: 'Jan 10, 2025', type: 'Basic Wash', provider: 'Quick Wash', cost: '$15.00' },
            { id: 2, date: 'Sep 05, 2025', type: 'Interior Clean', provider: 'Clean Mobile', cost: '$25.00' }
        ],
        documents: [
            { id: 'DOC-1005', title: 'Purchase_Invoice_NY221.pdf', type: 'Compliance', size: '1.5 MB', uploader: 'Admin', issueDate: 'Feb 12, 2020', expiryDate: 'Feb 12, 2025', status: 'Expired' },
            { id: 'DOC-1006', title: 'Service_History_Bolan.pdf', type: 'Maintenance', size: '2.1 MB', uploader: 'Admin', issueDate: 'Dec 20, 2025', expiryDate: 'Dec 20, 2025', status: 'Active' }
        ]
    },
    {
        id: 'V-1006',
        name: 'Hino City Bus',
        model: 'City Bus',
        registration: 'HIN-452-B',
        img: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?q=80&w=600&auto=format&fit=crop',
        type: 'Bus',
        assignedDriver: {
            name: 'George Miller',
            img: 'https://i.pravatar.cc/150?img=52',
            role: 'Senior Driver',
            joined: 'Jan 15, 2015',
            project: 'Airport Shuttle'
        },
        status: 'Active',
        lastService: 'Feb 01, 2025',
        basicInfo: {
            make: 'Hino',
            model: 'AK-1J',
            year: '2019',
            vin: 'HNRRS1J...5566',
            color: 'Blue/White',
            class: 'Public Transport'
        },
        engineFuel: {
            engineType: '8.0L Turbo Diesel',
            transmission: 'Manual',
            fuelType: 'Diesel',
            batteryCapacity: '24V',
            driveType: 'RWD',
            efficiency: '25 L/100km'
        },
        ownership: {
            licensePlate: 'HIN-452-B',
            ownershipType: 'City Owned',
            purchaseDate: 'Mar 10, 2019',
            registrationExpiry: 'Mar 10, 2025',
            warrantyStatus: 'Expired',
            daysLeft: 0
        },
        operational: {
            odometer: '150,000 km',
            fuelLevel: '50%',
            lastUpdated: 'Today, 06:15 AM'
        },
        maintenanceHistory: [
            { id: 'MH-1006-1', serviceType: { main: 'Major Service', sub: '150k Service with Brakes' }, dueDate: 'Feb 01, 2025', vendor: { name: 'Bus Fleet Services', initials: 'BFS' }, cost: '$2,500.00', status: 'Completed' },
            { id: 'MH-1006-2', serviceType: { main: 'Cooling System', sub: 'Radiator Replacement' }, dueDate: 'Aug 15, 2025', vendor: { name: 'Heavy Duty Repairs', initials: 'HDR' }, cost: '$1,800.00', status: 'Completed' }
        ],
        inspections: [
            {
                id: 'INSP-105',
                date: 'Oct 24, 2025',
                type: 'Post-Trip Check',
                status: 'Failed',
                inspector: { name: 'J. Doe', initials: 'JD', img: 'https://i.pravatar.cc/150?img=11' },
                findings: { engine: [{ name: 'Oil Leak', status: 'Failed', notes: 'Severe leak detected' }] }
            }
        ],
        serviceHistory: [
            { id: 1, date: 'Feb 05, 2025', type: 'Exterior Clean', provider: 'Bus Wash Depot', cost: '$60.00' },
            { id: 2, date: 'Dec 10, 2025', type: 'Interior Deep Clean', provider: 'Transit Cleaners', cost: '$180.00' }
        ],
        documents: [
            { id: 'DOC-1007', title: 'Ownership_Hino_452B.pdf', type: 'Registration', size: '5.2 MB', uploader: 'Admin', issueDate: 'Mar 10, 2019', expiryDate: 'Mar 10, 2025', status: 'Expired' },
            { id: 'DOC-1008', title: 'Maintenance_Log_2025.pdf', type: 'Maintenance', size: '4.8 MB', uploader: 'J. Doe', issueDate: 'Feb 05, 2025', expiryDate: 'Feb 05, 2025', status: 'Active' }
        ]
    },
    // ADDING 10 NEW VEHICLES WITH COMPLETE DATA
    {
        id: 'V-1011',
        name: 'Tesla Model 3',
        model: 'Sedan',
        registration: 'TES-001-A',
        img: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=600&auto=format&fit=crop',
        type: 'Sedan',
        assignedDriver: {
            name: 'Alex Johnson',
            img: 'https://i.pravatar.cc/150?img=8',
            role: 'Executive',
            joined: 'Mar 20, 2025',
            project: 'Corporate Fleet'
        },
        status: 'Active',
        lastService: 'Mar 15, 2025',
        basicInfo: {
            make: 'Tesla',
            model: 'Model 3',
            year: '2025',
            vin: '5YJ3E1EA...1122',
            color: 'Midnight Silver',
            class: 'Executive Sedan'
        },
        engineFuel: {
            engineType: 'Electric Motor',
            transmission: 'Single-Speed',
            fuelType: 'Electric',
            batteryCapacity: '75 kWh',
            driveType: 'RWD',
            efficiency: '131 MPGe'
        },
        ownership: {
            licensePlate: 'TES-001-A',
            ownershipType: 'Company Owned',
            purchaseDate: 'Apr 10, 2025',
            registrationExpiry: 'Apr 10, 2025',
            warrantyStatus: 'Active (4 Year / 50,000 mi)',
            daysLeft: 650
        },
        operational: {
            odometer: '8,200 mi',
            fuelLevel: '90%',
            lastUpdated: 'Today, 09:15 AM'
        },
        maintenanceHistory: [
            { id: 'MH-1011-1', serviceType: { main: 'Software Update', sub: 'Firmware v11.0' }, dueDate: 'Mar 15, 2025', vendor: { name: 'Tesla Service', initials: 'TS' }, cost: '$0.00', status: 'Completed' },
            { id: 'MH-1011-2', serviceType: { main: 'Tire Rotation', sub: 'Seasonal Rotation' }, dueDate: 'Jan 10, 2025', vendor: { name: 'Tesla Mobile', initials: 'TM' }, cost: '$85.00', status: 'Completed' },
            { id: 'MH-1011-3', serviceType: { main: 'Brake Inspection', sub: 'Annual Brake Check' }, dueDate: 'Dec 05, 2025', vendor: { name: 'EV Specialists', initials: 'EV' }, cost: '$120.00', status: 'Completed' }
        ],
        inspections: [
            {
                id: 'INSP-106',
                date: 'Mar 20, 2025',
                type: 'EV Safety Check',
                status: 'Passed',
                inspector: { name: 'E. Volt', initials: 'EV', img: 'https://i.pravatar.cc/150?img=19' },
                findings: {
                    battery: [
                        { name: 'Battery Health', status: 'Passed', value: '98%', notes: 'Optimal condition' },
                        { name: 'Charging System', status: 'Passed', notes: 'No issues detected' }
                    ]
                }
            },
            {
                id: 'INSP-107',
                date: 'Nov 15, 2025',
                type: 'Pre-Winter Check',
                status: 'Passed',
                inspector: { name: 'W. Snow', initials: 'WS', img: 'https://i.pravatar.cc/150?img=44' },
                findings: {
                    exterior: [
                        { name: 'Wiper Blades', status: 'Passed', notes: 'Good condition' },
                        { name: 'Tire Pressure', status: 'Passed', value: '42 PSI' }
                    ]
                }
            }
        ],
        serviceHistory: [
            { id: 1, date: 'Mar 18, 2025', type: 'Full Detailing', provider: 'Premium Detailing', cost: '$200.00' },
            { id: 2, date: 'Dec 20, 2025', type: 'Interior Sanitization', provider: 'Clean Care', cost: '$95.00' },
            { id: 3, date: 'Aug 10, 2025', type: 'Ceramic Coating', provider: 'Shine Masters', cost: '$500.00' }
        ],
        documents: [
            { id: 1, title: 'EV Tax Credit Form', type: 'PDF', date: 'Apr 15, 2025', size: '1.8 MB' },
            { id: 2, title: 'Supercharging Agreement', type: 'PDF', date: 'Apr 12, 2025', size: '2.3 MB' },
            { id: 3, title: 'Battery Warranty', type: 'PDF', date: 'Apr 10, 2025', size: '3.5 MB' }
        ]
    },
    {
        id: 'V-1012',
        name: 'Chevrolet Silverado',
        model: '2500HD',
        registration: 'TRK-789-B',
        img: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=600&auto=format&fit=crop',
        type: 'Pickup',
        assignedDriver: {
            name: 'Carlos Mendez',
            img: 'https://i.pravatar.cc/150?img=21',
            role: 'Construction Foreman',
            joined: 'Feb 15, 2022',
            project: 'Westside Development'
        },
        status: 'In Service',
        lastService: 'Feb 28, 2025',
        basicInfo: {
            make: 'Chevrolet',
            model: 'Silverado 2500HD',
            year: '2022',
            vin: '1GC4YPE7...3344',
            color: 'Summit White',
            class: 'Heavy Duty Truck'
        },
        engineFuel: {
            engineType: '6.6L V8 Diesel',
            transmission: '10-Speed Automatic',
            fuelType: 'Diesel',
            batteryCapacity: '12V 95Ah',
            driveType: '4WD',
            efficiency: '14 City / 18 Hwy'
        },
        ownership: {
            licensePlate: 'TRK-789-B',
            ownershipType: 'Company Owned',
            purchaseDate: 'Mar 20, 2022',
            registrationExpiry: 'Mar 20, 2025',
            warrantyStatus: 'Active (5 Year / 100,000 mi)',
            daysLeft: 320
        },
        operational: {
            odometer: '42,500 mi',
            fuelLevel: '45%',
            lastUpdated: 'Today, 02:30 PM'
        },
        maintenanceHistory: [
            { id: 'MH-1012-1', serviceType: { main: 'Oil Change', sub: 'Diesel Oil & Filter' }, dueDate: 'Feb 28, 2025', vendor: { name: 'Heavy Duty Shop', initials: 'HD' }, cost: '$250.00', status: 'Completed' },
            { id: 'MH-1012-2', serviceType: { main: 'DEF System', sub: 'DEF Fluid Refill' }, dueDate: 'Jan 15, 2025', vendor: { name: 'Diesel Experts', initials: 'DE' }, cost: '$180.00', status: 'Completed' },
            { id: 'MH-1012-3', serviceType: { main: 'Suspension', sub: 'Shock Replacement' }, dueDate: 'Nov 10, 2025', vendor: { name: 'Truck Suspension Co', initials: 'TS' }, cost: '$850.00', status: 'Completed' }
        ],
        inspections: [
            {
                id: 'INSP-108',
                date: 'Mar 01, 2025',
                type: 'DOT Inspection',
                status: 'Passed',
                inspector: { name: 'D. Officer', initials: 'DO', img: 'https://i.pravatar.cc/150?img=33' },
                findings: {
                    safety: [
                        { name: 'Brakes', status: 'Passed', notes: 'Within specifications' },
                        { name: 'Lights', status: 'Passed', notes: 'All functioning' }
                    ]
                }
            },
            {
                id: 'INSP-109',
                date: 'Dec 20, 2025',
                type: 'Winter Prep',
                status: 'Passed',
                inspector: { name: 'M. Winter', initials: 'MW', img: 'https://i.pravatar.cc/150?img=55' },
                findings: {
                    exterior: [
                        { name: 'Block Heater', status: 'Passed', notes: 'Operational' },
                        { name: 'Winter Tires', status: 'Passed', notes: 'Installed' }
                    ]
                }
            }
        ],
        serviceHistory: [
            { id: 1, date: 'Mar 05, 2025', type: 'Underbody Wash', provider: 'Truck Wash', cost: '$45.00' },
            { id: 2, date: 'Dec 25, 2025', type: 'Interior Deep Clean', provider: 'Detail Pro', cost: '$120.00' },
            { id: 3, date: 'Sep 15, 2025', type: 'Exterior Polish', provider: 'Shine On', cost: '$180.00' }
        ],
        documents: [
            { id: 1, title: 'Commercial Registration', type: 'PDF', date: 'Mar 25, 2022', size: '2.1 MB' },
            { id: 2, title: 'Weight Certificate', type: 'PDF', date: 'Mar 22, 2022', size: '1.5 MB' },
            { id: 3, title: 'Emissions Test', type: 'PDF', date: 'Feb 28, 2025', size: '0.9 MB' }
        ]
    },
    {
        id: 'V-1013',
        name: 'Volkswagen ID.4',
        model: 'SUV',
        registration: 'EV-456-C',
        img: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=600&auto=format&fit=crop',
        type: 'SUV',
        assignedDriver: {
            name: 'Sarah Chen',
            img: 'https://i.pravatar.cc/150?img=28',
            role: 'Marketing Director',
            joined: 'Jun 10, 2025',
            project: 'Client Visits'
        },
        status: 'Active',
        lastService: 'Jan 20, 2025',
        basicInfo: {
            make: 'Volkswagen',
            model: 'ID.4',
            year: '2025',
            vin: '1V2AB9CA...7788',
            color: 'Moonstone Gray',
            class: 'Electric SUV'
        },
        engineFuel: {
            engineType: 'Electric Motor',
            transmission: 'Single-Speed',
            fuelType: 'Electric',
            batteryCapacity: '82 kWh',
            driveType: 'AWD',
            efficiency: '115 MPGe'
        },
        ownership: {
            licensePlate: 'EV-456-C',
            ownershipType: 'Company Owned',
            purchaseDate: 'Jul 05, 2025',
            registrationExpiry: 'Jul 05, 2025',
            warrantyStatus: 'Active (4 Year / 50,000 mi)',
            daysLeft: 710
        },
        operational: {
            odometer: '6,800 mi',
            fuelLevel: '85%',
            lastUpdated: 'Today, 11:45 AM'
        },
        maintenanceHistory: [
            { id: 'MH-1013-1', serviceType: { main: '10k Service', sub: 'EV System Check' }, dueDate: 'Jan 20, 2025', vendor: { name: 'VW Electric Center', initials: 'VW' }, cost: '$0.00', status: 'Completed' },
            { id: 'MH-1013-2', serviceType: { main: 'Tire Rotation', sub: 'Seasonal Maintenance' }, dueDate: 'Oct 15, 2025', vendor: { name: 'Tire Pro', initials: 'TP' }, cost: '$75.00', status: 'Completed' }
        ],
        inspections: [
            {
                id: 'INSP-110',
                date: 'Feb 01, 2025',
                type: 'EV Battery Health',
                status: 'Passed',
                inspector: { name: 'B. Power', initials: 'BP', img: 'https://i.pravatar.cc/150?img=37' },
                findings: {
                    battery: [
                        { name: 'Battery Capacity', status: 'Passed', value: '100%', notes: 'Full capacity maintained' },
                        { name: 'Charging Port', status: 'Passed', notes: 'Clean and functional' }
                    ]
                }
            }
        ],
        serviceHistory: [
            { id: 1, date: 'Feb 05, 2025', type: 'Interior Detail', provider: 'Clean EV', cost: '$150.00' },
            { id: 2, date: 'Nov 10, 2025', type: 'Exterior Wash', provider: 'Green Wash', cost: '$35.00' }
        ],
        documents: [
            { id: 1, title: 'EV Purchase Agreement', type: 'PDF', date: 'Jul 05, 2025', size: '2.8 MB' },
            { id: 2, title: 'Charging Station Access', type: 'PDF', date: 'Jul 10, 2025', size: '1.2 MB' },
            { id: 3, title: 'Software Update Log', type: 'PDF', date: 'Jan 25, 2025', size: '0.8 MB' }
        ]
    },
    {
        id: 'V-1014',
        name: 'Ford Transit',
        model: '350 HD',
        registration: 'VAN-555-D',
        img: 'https://images.unsplash.com/photo-1621350616999-f236965421da?q=80&w=600&auto=format&fit=crop',
        type: 'Van',
        assignedDriver: {
            name: 'James Wilson',
            img: 'https://i.pravatar.cc/150?img=45',
            role: 'Delivery Manager',
            joined: 'Aug 15, 2021',
            project: 'Logistics Network'
        },
        status: 'Active',
        lastService: 'Mar 10, 2025',
        basicInfo: {
            make: 'Ford',
            model: 'Transit 350',
            year: '2021',
            vin: '1FTBR1A...6677',
            color: 'Agate Black',
            class: 'Commercial Van'
        },
        engineFuel: {
            engineType: '3.5L EcoBoost V6',
            transmission: '10-Speed Automatic',
            fuelType: 'Gasoline',
            batteryCapacity: '12V 80Ah',
            driveType: 'RWD',
            efficiency: '15 City / 19 Hwy'
        },
        ownership: {
            licensePlate: 'VAN-555-D',
            ownershipType: 'Company Owned',
            purchaseDate: 'Sep 10, 2021',
            registrationExpiry: 'Sep 10, 2025',
            warrantyStatus: 'Active',
            daysLeft: 120
        },
        operational: {
            odometer: '68,400 mi',
            fuelLevel: '70%',
            lastUpdated: 'Today, 03:20 PM'
        },
        maintenanceHistory: [
            { id: 'MH-1014-1', serviceType: { main: '60k Service', sub: 'Major Maintenance' }, dueDate: 'Mar 10, 2025', vendor: { name: 'Fleet Maintenance', initials: 'FM' }, cost: '$650.00', status: 'Completed' },
            { id: 'MH-1014-2', serviceType: { main: 'Brake Service', sub: 'Pad & Rotor Replacement' }, dueDate: 'Dec 05, 2025', vendor: { name: 'Brake Masters', initials: 'BM' }, cost: '$450.00', status: 'Completed' },
            { id: 'MH-1014-3', serviceType: { main: 'Transmission', sub: 'Fluid Change' }, dueDate: 'Aug 20, 2025', vendor: { name: 'Transmission Pro', initials: 'TP' }, cost: '$320.00', status: 'Completed' }
        ],
        inspections: [
            {
                id: 'INSP-111',
                date: 'Mar 15, 2025',
                type: 'Commercial Vehicle',
                status: 'Passed',
                inspector: { name: 'C. Inspector', initials: 'CI', img: 'https://i.pravatar.cc/150?img=29' },
                findings: {
                    commercial: [
                        { name: 'Cargo Security', status: 'Passed', notes: 'All tie-downs secure' },
                        { name: 'Loading Capacity', status: 'Passed', notes: 'Within limits' }
                    ]
                }
            }
        ],
        serviceHistory: [
            { id: 1, date: 'Mar 12, 2025', type: 'Full Service Wash', provider: 'Van Cleaners', cost: '$60.00' },
            { id: 2, date: 'Jan 15, 2025', type: 'Interior Sanitization', provider: 'Clean Fleet', cost: '$95.00' }
        ],
        documents: [
            { id: 1, title: 'Commercial Insurance', type: 'PDF', date: 'Sep 15, 2021', size: '3.2 MB' },
            { id: 2, title: 'Weight Distribution', type: 'PDF', date: 'Sep 12, 2021', size: '1.8 MB' }
        ]
    },
    {
        id: 'V-1015',
        name: 'Toyota Camry',
        model: 'Hybrid',
        registration: 'CAM-789-E',
        img: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=600&auto=format&fit=crop',
        type: 'Sedan',
        assignedDriver: {
            name: 'Lisa Park',
            img: 'https://i.pravatar.cc/150?img=31',
            role: 'HR Manager',
            joined: 'Jan 20, 2022',
            project: 'Employee Transport'
        },
        status: 'Active',
        lastService: 'Feb 15, 2025',
        basicInfo: {
            make: 'Toyota',
            model: 'Camry Hybrid',
            year: '2022',
            vin: '4T1B11HK...9988',
            color: 'Midnight Blue',
            class: 'Executive Sedan'
        },
        engineFuel: {
            engineType: '2.5L Hybrid',
            transmission: 'eCVT',
            fuelType: 'Hybrid',
            batteryCapacity: 'Hybrid Battery',
            driveType: 'FWD',
            efficiency: '51 City / 53 Hwy'
        },
        ownership: {
            licensePlate: 'CAM-789-E',
            ownershipType: 'Company Owned',
            purchaseDate: 'Mar 01, 2022',
            registrationExpiry: 'Mar 01, 2025',
            warrantyStatus: 'Active (3 Year / 36,000 mi)',
            daysLeft: 290
        },
        operational: {
            odometer: '22,500 mi',
            fuelLevel: '75%',
            lastUpdated: 'Today, 04:10 PM'
        },
        maintenanceHistory: [
            { id: 'MH-1015-1', serviceType: { main: '20k Service', sub: 'Hybrid System Check' }, dueDate: 'Feb 15, 2025', vendor: { name: 'Toyota Hybrid Care', initials: 'TH' }, cost: '$350.00', status: 'Completed' },
            { id: 'MH-1015-2', serviceType: { main: 'Oil Change', sub: 'Synthetic Blend' }, dueDate: 'Nov 10, 2025', vendor: { name: 'Quick Lube', initials: 'QL' }, cost: '$85.00', status: 'Completed' }
        ],
        inspections: [
            {
                id: 'INSP-112',
                date: 'Feb 20, 2025',
                type: 'Hybrid System',
                status: 'Passed',
                inspector: { name: 'H. Tech', initials: 'HT', img: 'https://i.pravatar.cc/150?img=42' },
                findings: {
                    hybrid: [
                        { name: 'Battery Health', status: 'Passed', value: 'Excellent' },
                        { name: 'Regen Braking', status: 'Passed', notes: 'Functioning normally' }
                    ]
                }
            }
        ],
        serviceHistory: [
            { id: 1, date: 'Feb 25, 2025', type: 'Full Detail', provider: 'Executive Detail', cost: '$180.00' },
            { id: 2, date: 'Dec 15, 2025', type: 'Interior Clean', provider: 'Clean Car', cost: '$75.00' }
        ],
        documents: [
            { id: 1, title: 'Hybrid Warranty', type: 'PDF', date: 'Mar 05, 2022', size: '2.5 MB' },
            { id: 2, title: 'Service Records', type: 'PDF', date: 'Feb 20, 2025', size: '1.9 MB' }
        ]
    },
    {
        id: 'V-1016',
        name: 'BMW X5',
        model: 'xDrive40i',
        registration: 'BMW-123-F',
        img: 'https://images.unsplash.com/photo-1555212697-194d092e3b8f?q=80&w=600&auto=format&fit=crop',
        type: 'SUV',
        assignedDriver: {
            name: 'Michael Brown',
            img: 'https://i.pravatar.cc/150?img=9',
            role: 'Director',
            joined: 'May 15, 2025',
            project: 'Executive Transport'
        },
        status: 'Active',
        lastService: 'Jan 30, 2025',
        basicInfo: {
            make: 'BMW',
            model: 'X5 xDrive40i',
            year: '2025',
            vin: '5UXCR6C0...5566',
            color: 'Phytonic Blue',
            class: 'Luxury SUV'
        },
        engineFuel: {
            engineType: '3.0L Turbo I6',
            transmission: '8-Speed Automatic',
            fuelType: 'Gasoline',
            batteryCapacity: '12V 105Ah',
            driveType: 'AWD',
            efficiency: '21 City / 26 Hwy'
        },
        ownership: {
            licensePlate: 'BMW-123-F',
            ownershipType: 'Leased',
            purchaseDate: 'Jun 01, 2025',
            registrationExpiry: 'Jun 01, 2025',
            warrantyStatus: 'Active (4 Year / 50,000 mi)',
            daysLeft: 700
        },
        operational: {
            odometer: '9,800 mi',
            fuelLevel: '80%',
            lastUpdated: 'Today, 10:00 AM'
        },
        maintenanceHistory: [
            { id: 'MH-1016-1', serviceType: { main: '10k Service', sub: 'Premium Maintenance' }, dueDate: 'Jan 30, 2025', vendor: { name: 'BMW Service', initials: 'BM' }, cost: '$0.00', status: 'Completed' },
            { id: 'MH-1016-2', serviceType: { main: 'Software Update', sub: 'iDrive 8.5' }, dueDate: 'Oct 15, 2025', vendor: { name: 'BMW Tech', initials: 'BT' }, cost: '$0.00', status: 'Completed' }
        ],
        inspections: [
            {
                id: 'INSP-113',
                date: 'Feb 05, 2025',
                type: 'Luxury Vehicle',
                status: 'Passed',
                inspector: { name: 'L. Luxury', initials: 'LL', img: 'https://i.pravatar.cc/150?img=17' },
                findings: {
                    luxury: [
                        { name: 'Leather Condition', status: 'Passed', notes: 'Excellent' },
                        { name: 'Tech Systems', status: 'Passed', notes: 'All functional' }
                    ]
                }
            }
        ],
        serviceHistory: [
            { id: 1, date: 'Feb 10, 2025', type: 'Premium Detail', provider: 'Luxury Detailing', cost: '$350.00' },
            { id: 2, date: 'Dec 20, 2025', type: 'Interior Condition', provider: 'Leather Care', cost: '$200.00' }
        ],
        documents: [
            { id: 1, title: 'Lease Agreement', type: 'PDF', date: 'Jun 01, 2025', size: '4.5 MB' },
            { id: 2, title: 'Maintenance Package', type: 'PDF', date: 'Jun 05, 2025', size: '2.8 MB' }
        ]
    },
    {
        id: 'V-1017',
        name: 'Mercedes Sprinter',
        model: 'Cargo Van',
        registration: 'SPR-456-G',
        img: 'https://images.unsplash.com/photo-1581452140409-760331006950?q=80&w=600&auto=format&fit=crop',
        type: 'Van',
        assignedDriver: {
            name: 'David Clark',
            img: 'https://i.pravatar.cc/150?img=24',
            role: 'Service Technician',
            joined: 'Mar 10, 2022',
            project: 'Mobile Workshop'
        },
        status: 'In Service',
        lastService: 'Feb 25, 2025',
        basicInfo: {
            make: 'Mercedes-Benz',
            model: 'Sprinter 2500',
            year: '2022',
            vin: 'WD4PD4E4...7788',
            color: 'White',
            class: 'Service Van'
        },
        engineFuel: {
            engineType: '2.0L Turbo Diesel',
            transmission: '7-Speed Automatic',
            fuelType: 'Diesel',
            batteryCapacity: '12V 100Ah',
            driveType: 'RWD',
            efficiency: '22 City / 25 Hwy'
        },
        ownership: {
            licensePlate: 'SPR-456-G',
            ownershipType: 'Company Owned',
            purchaseDate: 'Apr 15, 2022',
            registrationExpiry: 'Apr 15, 2025',
            warrantyStatus: 'Active',
            daysLeft: 350
        },
        operational: {
            odometer: '35,600 mi',
            fuelLevel: '60%',
            lastUpdated: 'Today, 01:30 PM'
        },
        maintenanceHistory: [
            { id: 'MH-1017-1', serviceType: { main: '30k Service', sub: 'Diesel Maintenance' }, dueDate: 'Feb 25, 2025', vendor: { name: 'Mercedes Van Center', initials: 'MV' }, cost: '$850.00', status: 'Completed' },
            { id: 'MH-1017-2', serviceType: { main: 'DPF Cleaning', sub: 'Diesel Filter' }, dueDate: 'Nov 15, 2025', vendor: { name: 'Diesel Specialists', initials: 'DS' }, cost: '$450.00', status: 'Completed' }
        ],
        inspections: [
            {
                id: 'INSP-114',
                date: 'Mar 01, 2025',
                type: 'Commercial Inspection',
                status: 'Active',
                progress: 60,
                inspector: { name: 'V. Inspector', initials: 'VI', img: 'https://i.pravatar.cc/150?img=38' },
                findings: {
                    commercial: [
                        { name: 'Tool Storage', status: 'Pending', notes: 'Being organized' },
                        { name: 'Safety Equipment', status: 'Passed', notes: 'All present' }
                    ]
                }
            }
        ],
        serviceHistory: [
            { id: 1, date: 'Feb 28, 2025', type: 'Exterior Wash', provider: 'Van Wash', cost: '$40.00' },
            { id: 2, date: 'Jan 10, 2025', type: 'Interior Organization', provider: 'Van Systems', cost: '$150.00' }
        ],
        documents: [
            { id: 1, title: 'Service Van Setup', type: 'PDF', date: 'Apr 20, 2022', size: '3.5 MB' },
            { id: 2, title: 'Tool Inventory', type: 'PDF', date: 'Feb 28, 2025', size: '2.1 MB' }
        ]
    },
    {
        id: 'V-1018',
        name: 'Honda Civic',
        model: 'Touring',
        registration: 'CIV-789-H',
        img: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=600&auto=format&fit=crop',
        type: 'Sedan',
        assignedDriver: {
            name: 'Emma Watson',
            img: 'https://i.pravatar.cc/150?img=1',
            role: 'Sales Associate',
            joined: 'Sep 15, 2025',
            project: 'Client Meetings'
        },
        status: 'Active',
        lastService: 'Mar 05, 2025',
        basicInfo: {
            make: 'Honda',
            model: 'Civic Touring',
            year: '2025',
            vin: '2HGFC2F5...3344',
            color: 'Sonic Gray',
            class: 'Compact Sedan'
        },
        engineFuel: {
            engineType: '1.5L Turbo',
            transmission: 'CVT',
            fuelType: 'Gasoline',
            batteryCapacity: '12V 50Ah',
            driveType: 'FWD',
            efficiency: '31 City / 38 Hwy'
        },
        ownership: {
            licensePlate: 'CIV-789-H',
            ownershipType: 'Company Owned',
            purchaseDate: 'Oct 01, 2025',
            registrationExpiry: 'Oct 01, 2025',
            warrantyStatus: 'Active (3 Year / 36,000 mi)',
            daysLeft: 900
        },
        operational: {
            odometer: '7,200 mi',
            fuelLevel: '55%',
            lastUpdated: 'Today, 11:00 AM'
        },
        maintenanceHistory: [
            { id: 'MH-1018-1', serviceType: { main: '7.5k Service', sub: 'First Service' }, dueDate: 'Mar 05, 2025', vendor: { name: 'Honda Service', initials: 'HS' }, cost: '$0.00', status: 'Completed' },
            { id: 'MH-1018-2', serviceType: { main: 'Tire Rotation', sub: 'First Rotation' }, dueDate: 'Dec 20, 2025', vendor: { name: 'Tire Center', initials: 'TC' }, cost: '$65.00', status: 'Completed' }
        ],
        inspections: [
            {
                id: 'INSP-115',
                date: 'Mar 10, 2025',
                type: 'Safety Check',
                status: 'Passed',
                inspector: { name: 'S. Safety', initials: 'SS', img: 'https://i.pravatar.cc/150?img=23' },
                findings: {
                    safety: [
                        { name: 'Airbags', status: 'Passed', notes: 'System normal' },
                        { name: 'Brake System', status: 'Passed', notes: 'Good condition' }
                    ]
                }
            }
        ],
        serviceHistory: [
            { id: 1, date: 'Mar 08, 2025', type: 'Full Detail', provider: 'Car Spa', cost: '$120.00' },
            { id: 2, date: 'Jan 15, 2025', type: 'Interior Clean', provider: 'Clean Rides', cost: '$60.00' }
        ],
        documents: [
            { id: 1, title: 'Purchase Agreement', type: 'PDF', date: 'Oct 01, 2025', size: '2.2 MB' },
            { id: 2, title: 'Service Records', type: 'PDF', date: 'Mar 05, 2025', size: '1.5 MB' }
        ]
    },
    {
        id: 'V-1019',
        name: 'Ram 1500',
        model: 'Laramie',
        registration: 'RAM-1500-I',
        img: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=600&auto=format&fit=crop',
        type: 'Pickup',
        assignedDriver: {
            name: 'Brian Taylor',
            img: 'https://i.pravatar.cc/150?img=15',
            role: 'Site Supervisor',
            joined: 'Jul 20, 2021',
            project: 'Construction Zone'
        },
        status: 'Active',
        lastService: 'Feb 20, 2025',
        basicInfo: {
            make: 'Ram',
            model: '1500 Laramie',
            year: '2022',
            vin: '1C6SRFFT...8899',
            color: 'Delmonico Red',
            class: 'Full-size Pickup'
        },
        engineFuel: {
            engineType: '5.7L HEMI V8',
            transmission: '8-Speed Automatic',
            fuelType: 'Gasoline',
            batteryCapacity: '12V 95Ah',
            driveType: '4WD',
            efficiency: '17 City / 23 Hwy'
        },
        ownership: {
            licensePlate: 'RAM-1500-I',
            ownershipType: 'Company Owned',
            purchaseDate: 'Aug 15, 2022',
            registrationExpiry: 'Aug 15, 2025',
            warrantyStatus: 'Active (5 Year / 60,000 mi)',
            daysLeft: 450
        },
        operational: {
            odometer: '28,500 mi',
            fuelLevel: '40%',
            lastUpdated: 'Today, 02:00 PM'
        },
        maintenanceHistory: [
            { id: 'MH-1019-1', serviceType: { main: '25k Service', sub: 'Major Service' }, dueDate: 'Feb 20, 2025', vendor: { name: 'Ram Service', initials: 'RS' }, cost: '$550.00', status: 'Completed' },
            { id: 'MH-1019-2', serviceType: { main: '4WD Service', sub: 'Transfer Case Fluid' }, dueDate: 'Oct 15, 2025', vendor: { name: '4WD Specialists', initials: '4W' }, cost: '$320.00', status: 'Completed' }
        ],
        inspections: [
            {
                id: 'INSP-116',
                date: 'Feb 25, 2025',
                type: 'Off-road Check',
                status: 'Passed',
                inspector: { name: 'O. Road', initials: 'OR', img: 'https://i.pravatar.cc/150?img=47' },
                findings: {
                    offroad: [
                        { name: 'Skid Plates', status: 'Passed', notes: 'No damage' },
                        { name: 'Suspension', status: 'Passed', notes: 'Good condition' }
                    ]
                }
            }
        ],
        serviceHistory: [
            { id: 1, date: 'Feb 22, 2025', type: 'Underbody Clean', provider: 'Truck Clean', cost: '$55.00' },
            { id: 2, date: 'Dec 10, 2025', type: 'Interior Detail', provider: 'Truck Interior Pro', cost: '$95.00' }
        ],
        documents: [
            { id: 1, title: 'Commercial Use Form', type: 'PDF', date: 'Aug 20, 2022', size: '2.8 MB' },
            { id: 2, title: '4WD Certification', type: 'PDF', date: 'Aug 18, 2022', size: '1.9 MB' }
        ]
    },
    {
        id: 'V-1020',
        name: 'Nissan Leaf',
        model: 'SV Plus',
        registration: 'LEAF-001-J',
        img: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=600&auto=format&fit=crop',
        type: 'Hatchback',
        assignedDriver: {
            name: 'Sophia Rodriguez',
            img: 'https://i.pravatar.cc/150?img=3',
            role: 'Sustainability Officer',
            joined: 'Apr 10, 2025',
            project: 'Green Initiative'
        },
        status: 'Active',
        lastService: 'Jan 15, 2025',
        basicInfo: {
            make: 'Nissan',
            model: 'Leaf SV Plus',
            year: '2025',
            vin: '1N4BZ1CV...2233',
            color: 'Glacier White',
            class: 'Electric Hatchback'
        },
        engineFuel: {
            engineType: 'Electric Motor',
            transmission: 'Single-Speed',
            fuelType: 'Electric',
            batteryCapacity: '62 kWh',
            driveType: 'FWD',
            efficiency: '123 MPGe'
        },
        ownership: {
            licensePlate: 'LEAF-001-J',
            ownershipType: 'Company Owned',
            purchaseDate: 'May 01, 2025',
            registrationExpiry: 'May 01, 2025',
            warrantyStatus: 'Active (8 Year / 100,000 mi)',
            daysLeft: 750
        },
        operational: {
            odometer: '5,600 mi',
            fuelLevel: '95%',
            lastUpdated: 'Today, 09:30 AM'
        },
        maintenanceHistory: [
            { id: 'MH-1020-1', serviceType: { main: '5k Check', sub: 'EV System Inspection' }, dueDate: 'Jan 15, 2025', vendor: { name: 'Nissan EV Service', initials: 'NE' }, cost: '$0.00', status: 'Completed' },
            { id: 'MH-1020-2', serviceType: { main: 'Software Update', sub: 'Navigation Update' }, dueDate: 'Nov 01, 2025', vendor: { name: 'Nissan Connect', initials: 'NC' }, cost: '$0.00', status: 'Completed' }
        ],
        inspections: [
            {
                id: 'INSP-117',
                date: 'Jan 20, 2025',
                type: 'EV Compliance',
                status: 'Passed',
                inspector: { name: 'E. Green', initials: 'EG', img: 'https://i.pravatar.cc/150?img=27' },
                findings: {
                    ev: [
                        { name: 'Charging Cable', status: 'Passed', notes: 'Good condition' },
                        { name: 'Battery Health', status: 'Passed', value: '100%' }
                    ]
                }
            }
        ],
        serviceHistory: [
            { id: 1, date: 'Jan 25, 2025', type: 'Exterior Wash', provider: 'Eco Wash', cost: '$30.00' },
            { id: 2, date: 'Oct 15, 2025', type: 'Interior Clean', provider: 'Green Clean', cost: '$50.00' }
        ],
        documents: [
            { id: 1, title: 'EV Tax Credit', type: 'PDF', date: 'May 05, 2025', size: '1.8 MB' },
            { id: 2, title: 'Charging Guide', type: 'PDF', date: 'May 10, 2025', size: '2.2 MB' }
        ]
    }
];

export const maintenanceStats = [
    { title: 'Vehicles in Shop', primaryValue: '7', tagLabel: '+2 this week', color: '#2563eb', footerType: 'tag', iconPrimary: MonitorHeartIcon },
    { title: 'Pending Approvals', primaryValue: '3', tagLabel: 'Urgent Action', color: '#d97706', footerType: 'tag', iconPrimary: AssignmentTwoToneIcon },
    { title: 'Upcoming Due (7 Days)', primaryValue: '5', color: '#7c3aed', footerType: 'tag', tagLabel: 'Normal', iconPrimary: EngineeringTwoToneIcon },
    { title: 'Maintenance Cost', primaryValue: '$12,450', tagLabel: 'YTD', color: '#16a34a', footerType: 'tag', iconPrimary: AssessmentIcon }
];

export const inspectionStats = [
    { title: 'Overdue', primaryValue: '12', tagLabel: '+2%', color: '#dc2626', footerType: 'tag', iconPrimary: SpeedIcon },
    { title: 'Upcoming Today', primaryValue: '8', tagLabel: '0%', color: '#2563eb', footerType: 'tag', iconPrimary: TimerIcon },
    { title: 'Failed', primaryValue: '3', tagLabel: '+1%', color: '#d97706', footerType: 'tag', iconPrimary: ErrorIcon },
    { title: 'Pending Review', primaryValue: '5', tagLabel: '-5%', color: '#7c3aed', footerType: 'tag', iconPrimary: CheckCircleIcon }
];

// Computed MAINTENANCE_TASKS
export const MAINTENANCE_TASKS = VEHICLES.reduce((acc, vehicle) => {
    if (vehicle.maintenanceHistory) {
        const tasks = vehicle.maintenanceHistory.map(task => ({
            ...task,
            vehicle: { id: vehicle.id, name: vehicle.name, img: vehicle.img }
        }));
        return [...acc, ...tasks];
    }
    return acc;
}, []);

// Computed ALL_INSPECTIONS
export const ALL_INSPECTIONS = VEHICLES.reduce((acc, vehicle) => {
    if (vehicle.inspections) {
        const insp = vehicle.inspections.map(item => ({
            ...item,
            vehicle: { id: vehicle.id, name: vehicle.name, img: vehicle.img }
        }));
        return [...acc, ...insp];
    }
    return acc;
}, []);

export const documentStats = [
    { title: 'Total Documents', primaryValue: '1,240', tagLabel: '+5%', color: '#2563eb', footerType: 'tag', iconPrimary: FolderSpecialIcon },
    { title: 'Expiring Soon (< 30 Days)', primaryValue: '12', tagLabel: 'Action Required', color: '#d97706', footerType: 'tag', iconPrimary: WarningAmberIcon },
    { title: 'Missing Documents', primaryValue: '4', tagLabel: 'Critical compliance gap', color: '#dc2626', footerType: 'tag', iconPrimary: AssignmentLateIcon }
];

// Computed ALL_DOCUMENTS
export const ALL_DOCUMENTS = VEHICLES.reduce((acc, vehicle) => {
    if (vehicle.documents) {
        const docs = vehicle.documents.map(item => ({
            ...item,
            vehicle: { id: vehicle.id, name: vehicle.name, img: vehicle.img }
        }));
        return [...acc, ...docs];
    }
    return acc;
}, []);

export default VEHICLES;
