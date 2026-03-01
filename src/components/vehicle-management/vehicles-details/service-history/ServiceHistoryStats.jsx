import PropTypes from 'prop-types';

// material-ui
import { useTheme } from '@mui/material/styles';
import Grid from '@mui/material/Grid';

// project imports
import ReportCard from 'components/cards/ReportCard';

// icons
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import SpeedIcon from '@mui/icons-material/Speed';
import EventRepeatIcon from '@mui/icons-material/EventRepeat';

const ServiceHistoryStats = ({ stats }) => {
    const theme = useTheme();

    const statsData = [
        {
            title: 'Total Cost YTD',
            primaryValue: stats.totalCost || '$0.00',
            tagLabel: stats.costTrend || '+0%',
            color: theme.palette.primary.main,
            footerType: 'tag',
            iconPrimary: AttachMoneyIcon
        },
        {
            title: 'Last Service Date',
            primaryValue: stats.lastServiceDate || 'N/A',
            tagLabel: stats.lastServiceDays || '0 days ago',
            color: theme.palette.info.main,
            footerType: 'tag',
            iconPrimary: CalendarMonthIcon
        },
        {
            title: 'Odometer',
            primaryValue: stats.odometer || '0 mi',
            tagLabel: 'Within limits',
            color: theme.palette.success.main,
            footerType: 'tag',
            iconPrimary: SpeedIcon
        },
        {
            title: 'Next Service Due',
            primaryValue: stats.nextServiceDate || 'N/A',
            tagLabel: stats.nextServiceRemaining || 'Pending',
            color: theme.palette.warning.main,
            footerType: 'tag',
            iconPrimary: EventRepeatIcon
        }
    ];

    return (
        <Grid container spacing={3} sx={{ mb: 4 }}>
            {statsData.map((data, index) => (
                <Grid key={index} size={{ xs: 12, sm: 6, md: 3 }}>
                    <ReportCard {...data} />
                </Grid>
            ))}
        </Grid>
    );
};

ServiceHistoryStats.propTypes = {
    stats: PropTypes.object.isRequired
};

export default ServiceHistoryStats;
