import PropTypes from 'prop-types';

// material-ui
import Grid from '@mui/material/Grid';

// project imports
import ReportCard from 'components/cards/ReportCard';
import { GRID_SPACING } from 'config';

const InspectionStats = ({ stats }) => {
    return (
        <Grid container spacing={GRID_SPACING}>
            {stats.map((data, index) => (
                <Grid key={index} item xs={12} sm={6} lg={3}>
                    <ReportCard {...data} />
                </Grid>
            ))}
        </Grid>
    );
};

InspectionStats.propTypes = {
    stats: PropTypes.array.isRequired
};

export default InspectionStats;
