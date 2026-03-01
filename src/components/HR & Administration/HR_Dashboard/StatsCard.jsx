import PropTypes from 'prop-types';
import { useTheme } from '@mui/material/styles';
import { Avatar, Box, Card, Grid, Typography } from '@mui/material';


const StatsCard = ({ title, count, subtitle, icon: Icon, color, trendKey, trendValue }) => {
    const theme = useTheme();

    return (
        <Card sx={{ border: '1px solid', borderColor: theme.palette.mode === 'dark' ? theme.palette.dark.main : theme.palette.grey[100] }}>
            <Box sx={{ p: 2.25 }}>
                <Grid container direction="column">
                    <Grid item>
                        <Grid container justifyContent="space-between" alignItems="center">
                            <Grid item>
                                <Avatar
                                    variant="rounded"
                                    sx={{
                                        ...theme.typography.commonAvatar,
                                        ...theme.typography.largeAvatar,
                                        backgroundColor: color ? theme.palette[color].light : theme.palette.primary.light,
                                        color: color ? theme.palette[color].dark : theme.palette.primary.dark,
                                    }}
                                >
                                    {Icon && <Icon fontSize="inherit" />}
                                </Avatar>
                            </Grid>
                            {trendValue && (
                                <Grid item>
                                    <Avatar
                                        variant="rounded"
                                        sx={{
                                            ...theme.typography.commonAvatar,
                                            ...theme.typography.mediumAvatar,
                                            backgroundColor: theme.palette.secondary.light,
                                            color: theme.palette.secondary.dark,
                                            width: 40,
                                            height: 24
                                        }}
                                    >
                                        <Typography variant="caption" sx={{ fontWeight: 600 }}>{trendValue}</Typography>
                                    </Avatar>
                                </Grid>
                            )}
                        </Grid>
                    </Grid>
                    <Grid item>
                        <Grid container alignItems="center">
                            <Grid item>
                                <Typography sx={{ fontSize: '2.125rem', fontWeight: 500, mr: 1, mt: 1.75, mb: 0.75 }}>
                                    {count}
                                </Typography>
                            </Grid>
                        </Grid>
                    </Grid>
                    <Grid item sx={{ mb: 1.25 }}>
                        <Typography
                            sx={{
                                fontSize: '1rem',
                                fontWeight: 500,
                                color: theme.palette.grey[500]
                            }}
                        >
                            {title}
                        </Typography>
                        <Typography
                            variant="caption"
                            sx={{
                                color: theme.palette.grey[500]
                            }}
                        >
                            {subtitle}
                        </Typography>
                    </Grid>
                </Grid>
            </Box>
        </Card>
    );
};

StatsCard.propTypes = {
    title: PropTypes.string,
    count: PropTypes.string,
    subtitle: PropTypes.string,
    icon: PropTypes.object,
    color: PropTypes.string,
    trendKey: PropTypes.string,
    trendValue: PropTypes.string
};

export default StatsCard;
