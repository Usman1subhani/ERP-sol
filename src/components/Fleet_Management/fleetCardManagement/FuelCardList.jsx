import { useState } from 'react';
import PropTypes from 'prop-types';
import { useTheme } from '@mui/material/styles';
import {
    Box,
    IconButton,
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

    LinearProgress,
    TablePagination
} from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import CreditCardIcon from '@mui/icons-material/CreditCard';

// asset import
import LocalGasStationOutlinedIcon from '@mui/icons-material/LocalGasStationOutlined';


const FuelCardList = ({ cards, onSelectCard, selectedCardId }) => {
    const theme = useTheme();
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Active': return 'success';
            case 'Blocked': return 'error';
            case 'Expiring': return 'warning';
            default: return 'primary';
        }
    };

    const getProviderColor = (provider) => {
        switch (provider) {
            case 'Shell': return '#FFD700'; // Gold/Yellow
            case 'BP': return '#009B3A';    // Green
            case 'Total': return '#ED1C24'; // Red
            default: return theme.palette.grey[500];
        }
    }

    return (
        <>
            <TableContainer>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Card Details</TableCell>
                            <TableCell>Assignment</TableCell>
                            <TableCell>Provider</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell>Monthly Limit</TableCell>
                            <TableCell align="right"></TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {cards.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((card) => {
                            const isSelected = selectedCardId === card.id;
                            const spendPercentage = (card.monthlySpend / card.monthlyLimit) * 100;

                            return (
                                <TableRow
                                    key={card.id}
                                    hover
                                    selected={isSelected}
                                    onClick={() => onSelectCard(card)}
                                    sx={{ cursor: 'pointer' }}
                                >
                                    <TableCell>
                                        <Stack direction="row" spacing={2} alignItems="center">
                                            <Avatar variant="rounded" sx={{ bgcolor: 'grey.900', color: 'white' }}>
                                                <CreditCardIcon sx={{ fontSize: '1.3rem' }} />
                                            </Avatar>
                                            <Box>
                                                <Typography variant="subtitle1">.... {card.cardNumber}</Typography>
                                                <Typography variant="caption" color="textSecondary">Exp: {card.expiry}</Typography>
                                            </Box>
                                        </Stack>
                                    </TableCell>
                                    <TableCell>
                                        <Stack direction="row" spacing={2} alignItems="center">
                                            <Avatar alt={card.driver} src="" /> {/* Placeholder for user image */}
                                            <Box>
                                                <Typography variant="subtitle1">{card.driver}</Typography>
                                                <Typography variant="caption" color="textSecondary">{card.vehicle}</Typography>
                                            </Box>
                                        </Stack>
                                    </TableCell>
                                    <TableCell>
                                        <Stack direction="row" spacing={1} alignItems="center">
                                            <LocalGasStationOutlinedIcon sx={{ color: getProviderColor(card.provider), fontSize: 20 }} />
                                            <Typography>{card.provider}</Typography>
                                        </Stack>
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            label={card.status}
                                            size="small"
                                            color={getStatusColor(card.status)}
                                            variant="light"
                                            sx={{ borderRadius: 1 }}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <Box sx={{ width: '100%', mr: 1 }}>
                                            <Stack direction="row" justifyContent="space-between" mb={0.5}>
                                                <Typography variant="caption" color="textSecondary">
                                                    <Typography component="span" variant="subtitle2" color={spendPercentage > 90 ? 'error.main' : 'primary.main'}>${card.monthlySpend.toFixed(2)}</Typography> spent
                                                </Typography>
                                                <Typography variant="caption" color="textSecondary">of ${card.monthlyLimit.toFixed(2)}</Typography>
                                            </Stack>
                                            <LinearProgress
                                                variant="determinate"
                                                value={spendPercentage}
                                                color={spendPercentage > 90 ? 'error' : 'primary'}
                                                sx={{ height: 6, borderRadius: 5 }}
                                            />
                                        </Box>
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>
            <TablePagination
                rowsPerPageOptions={[5, 10, 25]}
                component="div"
                count={cards.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
            />
        </>
    );
};

FuelCardList.propTypes = {
    cards: PropTypes.array,
    onSelectCard: PropTypes.func,
    selectedCardId: PropTypes.string
};

export default FuelCardList;
