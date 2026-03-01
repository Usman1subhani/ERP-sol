import PropTypes from 'prop-types';
import Grid from '@mui/material/Grid';

// project imports
import ReportCard from 'components/cards/ReportCard';
import { GRID_SPACING } from 'config';

// assets
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import LocalGasStationOutlinedIcon from '@mui/icons-material/LocalGasStationOutlined';
import TimelineIcon from '@mui/icons-material/Timeline';

const iconMap = {
    DirectionsCarIcon,
    CheckCircleOutlinedIcon,
    BuildOutlinedIcon,
    AttachMoneyIcon,
    LocalGasStationOutlinedIcon,
    TimelineIcon
};

const FleetStats = ({ stats }) => {
    return (
        <Grid container spacing={GRID_SPACING}>
            {stats.map((stat, index) => (
                <Grid key={index} size={{ xs: 12, sm: 6, lg: 2 }} >
                    <ReportCard
                        {...stat}
                        iconPrimary={iconMap[stat.iconPrimary]}
                    />
                </Grid>
            ))}
        </Grid>
    );
};

FleetStats.propTypes = {
    stats: PropTypes.array.isRequired
};

export default FleetStats;
