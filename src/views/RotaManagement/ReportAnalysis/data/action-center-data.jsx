import {
    EventBusy as UnassignedIcon,
    DateRange as LeaveClashIcon,
    AccessTime as OvertimeIcon,
    Warning as LimitIcon
} from '@mui/icons-material';

export const actionCenterData = [
    {
        icon: UnassignedIcon,
        title: "3 Unassigned Shifts",
        subtitle: "For tomorrow's schedule"
    },
    {
        icon: LeaveClashIcon,
        title: "2 Leave Clashes",
        subtitle: "Overlapping requests"
    },
    {
        icon: OvertimeIcon,
        title: "4 Overtime Requests",
        subtitle: "Pending approval"
    },
    {
        icon: LimitIcon,
        title: "Weekly Limit Alert",
        subtitle: "1 Employee exceeding"
    }
];
