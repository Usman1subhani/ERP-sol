import PropTypes from 'prop-types';

// material-ui
import { useTheme } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';

// icons
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const HistoryTable = ({ title, columns, data, fullWidth = false }) => {
    const theme = useTheme();

    return (
        <Card sx={{ borderRadius: 3, border: '1px solid', borderColor: theme.palette.divider, boxShadow: 'none', mt: 3 }}>
            <CardContent sx={{ p: 0 }}>
                <Box sx={{ p: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                        <Typography variant="h4" sx={{ fontWeight: 700 }}>{title}</Typography>
                    </Stack>
                    <Typography
                        variant="subtitle2"
                        color="primary"
                        sx={{ cursor: 'pointer', fontWeight: 700, '&:hover': { textDecoration: 'underline' } }}
                    >
                        View Full History →
                    </Typography>
                </Box>
                <TableContainer>
                    <Table size="medium">
                        <TableHead sx={{ bgcolor: theme.palette.grey[50] }}>
                            <TableRow>
                                {columns.map((col) => (
                                    <TableCell key={col} sx={{ fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', color: theme.palette.text.secondary, borderBottom: '1px solid', borderColor: theme.palette.divider }}>
                                        {col}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {data && data.length > 0 ? (
                                data.map((row) => (
                                    <TableRow key={row.id} hover sx={{ '&:last-child td': { border: 0 } }}>
                                        {Object.entries(row).filter(([key]) => key !== 'id').map(([key, val], idx) => (
                                            <TableCell key={idx} sx={{ py: 2 }}>
                                                {val === 'COMPLETED' ? (
                                                    <Stack direction="row" spacing={1} alignItems="center">
                                                        <CheckCircleIcon sx={{ fontSize: 16, color: 'success.main' }} />
                                                        <Typography variant="body2" sx={{ color: 'success.main', fontWeight: 800, fontSize: '0.75rem' }}>COMPLETED</Typography>
                                                    </Stack>
                                                ) : key === 'type' ? (
                                                    <Chip
                                                        label={val}
                                                        size="small"
                                                        sx={{
                                                            bgcolor: theme.palette.primary.light + '15',
                                                            color: theme.palette.primary.main,
                                                            fontWeight: 600,
                                                            borderRadius: 1.5,
                                                            fontSize: '0.75rem'
                                                        }}
                                                    />
                                                ) : (
                                                    <Typography variant="body2" sx={{ fontWeight: 500, color: theme.palette.text.primary }}>{val}</Typography>
                                                )}
                                            </TableCell>
                                        ))}
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={columns.length} align="center">
                                        <Typography variant="body2" sx={{ py: 6, color: theme.palette.text.secondary }}>No records found</Typography>
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            </CardContent>
        </Card>
    );
};

HistoryTable.propTypes = {
    title: PropTypes.string.isRequired,
    columns: PropTypes.array.isRequired,
    data: PropTypes.array.isRequired,
    fullWidth: PropTypes.bool
};

export default HistoryTable;
