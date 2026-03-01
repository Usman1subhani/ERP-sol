export const TICKET_DATA = [
    {
        id: '#ST-1024',
        subject: 'Fleet Fuel Report Error in Q3 Summary',
        module: 'Fleet',
        priority: 'Urgent',
        status: 'Open',
        lastUpdated: '2 mins ago',
        createdBy: 'John Doe',
        createdByImg: 'https://mui.com/static/images/avatar/1.jpg',
        assignedTo: 'Alex Rivera (Support)',
        assignedToImg: 'https://mui.com/static/images/avatar/8.jpg',
        conversation: [
            {
                id: 1,
                sender: 'John Doe',
                senderImg: 'https://mui.com/static/images/avatar/1.jpg',
                message: 'Hello! Ticket #ST-1024 has been successfully created. An agent will review your request and provide any amendments or logs if possible.',
                time: '11:42 AM',
                isAgent: false
            },
            {
                id: 2,
                sender: 'Alex Rivera (Support)',
                senderImg: 'https://mui.com/static/images/avatar/8.jpg',
                message: 'Hi John, I\'m looking into the fuel summary records now. It seems like an aggregation error in the reporting module for that specific region. Can you try refreshing your view? I\'ve just pushed a temporary fix to your role.',
                time: '11:53 AM',
                isAgent: true,
                attachment: 'screenshot_error_AAA.png'
            }
        ]
    },
    {
        id: '#ST-1025',
        subject: 'Payroll Calculation Discrepancy (Region: North)',
        module: 'HR',
        priority: 'High',
        status: 'In Progress',
        lastUpdated: '15 mins ago',
        createdBy: 'Sarah Miller',
        createdByImg: 'https://mui.com/static/images/avatar/2.jpg',
        assignedTo: 'Mike Johnson',
        assignedToImg: 'https://mui.com/static/images/avatar/9.jpg',
        conversation: [
            {
                id: 1,
                sender: 'Sarah Miller',
                senderImg: 'https://mui.com/static/images/avatar/2.jpg',
                message: 'I noticed a discrepancy in the payroll calculations for the North region. The overtime hours don\'t seem to be calculated correctly.',
                time: '10:15 AM',
                isAgent: false
            },
            {
                id: 2,
                sender: 'Mike Johnson',
                senderImg: 'https://mui.com/static/images/avatar/9.jpg',
                message: 'Thanks for reporting this. I\'m investigating the issue now. It appears to be related to the recent update in the payroll module.',
                time: '10:45 AM',
                isAgent: true
            }
        ]
    },
    {
        id: '#ST-1026',
        subject: 'Unable to export balance sheet for 2023',
        module: 'Finance',
        priority: 'Medium',
        status: 'Open',
        lastUpdated: '1 hour ago',
        createdBy: 'David Chen',
        createdByImg: 'https://mui.com/static/images/avatar/3.jpg',
        assignedTo: 'Emily Watson',
        assignedToImg: 'https://mui.com/static/images/avatar/10.jpg',
        conversation: [
            {
                id: 1,
                sender: 'David Chen',
                senderImg: 'https://mui.com/static/images/avatar/3.jpg',
                message: 'When I try to export the balance sheet for 2023, I get an error message. Can you help?',
                time: '9:30 AM',
                isAgent: false
            }
        ]
    },
    {
        id: '#ST-1027',
        subject: 'Login issue for new drivers (Mobile App)',
        module: 'Fleet',
        priority: 'Low',
        status: 'Resolved',
        lastUpdated: '3 hours ago',
        createdBy: 'Lisa Anderson',
        createdByImg: 'https://mui.com/static/images/avatar/4.jpg',
        assignedTo: 'Tom Harris',
        assignedToImg: 'https://mui.com/static/images/avatar/11.jpg',
        conversation: [
            {
                id: 1,
                sender: 'Lisa Anderson',
                senderImg: 'https://mui.com/static/images/avatar/4.jpg',
                message: 'New drivers are unable to log in to the mobile app. They receive an "invalid credentials" error.',
                time: '8:00 AM',
                isAgent: false
            },
            {
                id: 2,
                sender: 'Tom Harris',
                senderImg: 'https://mui.com/static/images/avatar/11.jpg',
                message: 'This has been resolved. The issue was with the authentication service. All new drivers should now be able to log in.',
                time: '10:30 AM',
                isAgent: true
            }
        ]
    },
    {
        id: '#ST-1028',
        subject: 'New feature request: Dark Mode implementation',
        module: 'General',
        priority: 'Low',
        status: 'Closed',
        lastUpdated: '1 day ago',
        createdBy: 'Robert Taylor',
        createdByImg: 'https://mui.com/static/images/avatar/5.jpg',
        assignedTo: 'Jessica Lee',
        assignedToImg: 'https://mui.com/static/images/avatar/12.jpg',
        conversation: [
            {
                id: 1,
                sender: 'Robert Taylor',
                senderImg: 'https://mui.com/static/images/avatar/5.jpg',
                message: 'It would be great to have a dark mode option for the dashboard.',
                time: 'Yesterday, 2:00 PM',
                isAgent: false
            },
            {
                id: 2,
                sender: 'Jessica Lee',
                senderImg: 'https://mui.com/static/images/avatar/12.jpg',
                message: 'Thank you for the suggestion! We\'ve added this to our feature roadmap for Q2 2024.',
                time: 'Yesterday, 4:30 PM',
                isAgent: true
            }
        ]
    }
];
