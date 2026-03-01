
import EMPLOYEES from 'data/employees';

// icons
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import EventBusyIcon from '@mui/icons-material/EventBusy';

export const attendanceStats = [
    {
        title: 'From yesterday',
        primaryValue: '142 / 150',
        secondaryValue: 'PRESENT TODAY',
        iconPrimary: CheckCircleIcon,
        color: '#2962ff',
        footerType: 'trend',
        trendValue: '+2%',
        trendDirection: 'up'
    },
    {
        title: 'Compared to average',
        primaryValue: '5',
        secondaryValue: 'LATE ARRIVALS',
        iconPrimary: AccessTimeIcon,
        color: '#ffab00', // Warning color
        footerType: 'trend',
        trendValue: '-10%',
        trendDirection: 'down'
    },
    {
        title: 'Same as yesterday',
        primaryValue: '2',
        secondaryValue: 'EARLY DEPARTURES',
        iconPrimary: ExitToAppIcon,
        color: '#f44336', // Error color might be too strong, maybe info? Let's stick to slight red or orange.
        footerType: 'trend', // Or just text
        trendValue: '0%',
        trendDirection: 'flat'
    },
    {
        title: 'Unplanned leave',
        primaryValue: '3',
        secondaryValue: 'ABSENCES',
        iconPrimary: EventBusyIcon,
        color: '#d84315',
        footerType: 'trend',
        trendValue: '+1%',
        trendDirection: 'up'
    }
];

// Helper to generate random time between range
const getRandomTime = (startHour, endHour) => {
    const hour = Math.floor(Math.random() * (endHour - startHour + 1)) + startHour;
    const minute = Math.floor(Math.random() * 60);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour;
    return `${displayHour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')} ${ampm}`;
};

// Generate attendance records based on employees
export const getAttendanceRecords = (dateObj) => {
    // If no date provided, default to today
    const targetDate = dateObj || new Date();
    const dateStr = targetDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    return EMPLOYEES.map((emp, index) => {
        // Randomize status for demo purposes, but consistent per day/id ideally. 
        // For simple mock, just randomize.
        const rand = Math.random();
        let status = 'On Time';
        let clockIn = getRandomTime(8, 9); // 8:00 AM - 9:59 AM
        let clockOut = getRandomTime(17, 18); // 5:00 PM - 6:59 PM
        let totalHours = '8h 30m';

        if (rand > 0.9) {
            status = 'Absent';
            clockIn = '-';
            clockOut = '-';
            totalHours = '0h 00m';
        } else if (rand > 0.8) {
            status = 'Late Arrival';
            clockIn = getRandomTime(10, 11);
            totalHours = '7h 15m';
        } else if (rand > 0.7) {
            status = 'Early Departure';
            clockOut = getRandomTime(15, 16);
            totalHours = '6h 45m';
        }

        return {
            id: emp.id,
            employee: emp, // Full employee object for avatar/name/role
            date: dateStr,
            clockIn,
            clockOut,
            totalHours,
            status
        };
    });
};

// Generate monthly attendance records
export const getMonthlyAttendanceRecords = (year, month) => {
    // Defaults if undefined
    const y = year || 2025;
    const m = month !== undefined ? month : 9; // Oct

    const daysInMonth = new Date(y, m + 1, 0).getDate();

    return EMPLOYEES.map(emp => {
        const attendance = [];
        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(y, m, day);
            const dayOfWeek = date.getDay();
            let status = 'present'; // Default

            // Randomize status
            const rand = Math.random();

            // Weekend logic (Sat/Sun)
            if (dayOfWeek === 0 || dayOfWeek === 6) {
                status = 'weekend';
            } else {
                if (rand > 0.95) status = 'absent';
                else if (rand > 0.9) status = 'leave';
                else if (rand > 0.85) status = 'late';
                else if (rand > 0.8) status = 'half-day';
            }

            attendance.push({
                date: day,
                dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
                status
            });
        }

        return {
            id: emp.id,
            employee: emp,
            attendance
        };
    });
};
