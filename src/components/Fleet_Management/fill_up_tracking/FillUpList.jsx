import PropTypes from 'prop-types';
import { useTheme } from '@mui/material/styles';
import {
    Box,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
    Stack,
    Avatar,
    Chip,
    Paper
} from '@mui/material';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import LocalGasStationIcon from '@mui/icons-material/LocalGasStation';

const FillUpList = ({ data }) => {
    const theme = useTheme();

    const getEfficiencyColor = (status) => {
        switch (status) {
            case 'Good': return 'success';
            case 'Poor': return 'error';
            case 'Average': return 'warning';
            default: return 'primary';
        }
    };

    return (
        <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
            <Table>
                <TableHead sx={{ bgcolor: 'grey.50' }}>
                    <TableRow>
                        <TableCell sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.75rem' }}>DATE & TIME</TableCell>
                        <TableCell sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.75rem' }}>VEHICLE / DRIVER</TableCell>
                        <TableCell sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.75rem' }}>STATION</TableCell>
                        <TableCell sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.75rem' }}>Litter</TableCell>
                        <TableCell sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.75rem' }}>COST</TableCell>
                        <TableCell sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.75rem' }}>EFFICIENCY</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {data.map((row) => (
                        <TableRow key={row.id} hover>
                            <TableCell sx={{ minWidth: 110 }}>
                                <Typography variant="body2" fontWeight={500} fontSize={12}>{row.date.split(' ').slice(0, 3).join(' ')}</Typography>
                                <Typography variant="caption" color="text.secondary">{row.date.split(' ').slice(3).join(' ')}</Typography>
                            </TableCell>
                            <TableCell>
                                <Stack direction="row" spacing={1} alignItems="center">
                                    <Avatar variant="rounded" sx={{ bgcolor: 'primary.light', color: 'primary.main', width: 30, height: 30 }}>
                                        <DirectionsCarIcon sx={{ fontSize: '1.2rem' }} />
                                    </Avatar>
                                    <Box>
                                        {/* <Typography variant="subtitle2">
                                            {row.vehicle.split('•')[0].trim()}
                                        </Typography>
                                        <Typography variant="subtitle2" color="text.secondary">
                                            {row.vehicle.split('•')[1]?.trim()}
                                        </Typography> */}
                                        <Typography variant="subtitle2" >{row.vehicle.split('.')[0].trim()}</Typography>
                                        <Typography variant="caption" color="text.secondary">{row.driver}</Typography>
                                    </Box>
                                </Stack>
                            </TableCell>
                            <TableCell sx={{ minWidth: 200 }}>
                                <Stack direction="row" spacing={1} alignItems="center">
                                    <LocalGasStationIcon color="warning" sx={{ fontSize: '1.2rem' }} />
                                    <Box>
                                        <Typography variant="body2">{row.station}</Typography>
                                        <Typography variant="caption" color="text.secondary">{row.stationType}</Typography>
                                    </Box>
                                </Stack>
                            </TableCell>
                            <TableCell>
                                <Typography variant="subtitle2">{row.qty}</Typography>
                            </TableCell>
                            <TableCell>
                                <Typography variant="subtitle2" fontWeight={700}>${row.cost.toFixed(2)}</Typography>
                            </TableCell>
                            <TableCell>
                                <Chip
                                    label={
                                        <Stack direction="column" alignItems="flex-start" sx={{ py: 0.5 }}>
                                            <Typography variant="caption" fontWeight={700} sx={{ lineHeight: 1 }}>{row.efficiency}</Typography>
                                            <Typography variant="caption" sx={{ fontSize: '0.65rem', opacity: 0.8 }}>Target: {row.target}</Typography>
                                        </Stack>
                                    }
                                    size="small"
                                    color={getEfficiencyColor(row.status)}
                                    variant="light"
                                    sx={{
                                        borderRadius: 1,
                                        height: 'auto',
                                        '& .MuiChip-label': { px: 1, py: 0.5 }
                                    }}
                                />
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
};

FillUpList.propTypes = {
    data: PropTypes.array
};

export default FillUpList;
