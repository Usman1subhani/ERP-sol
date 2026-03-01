import PropTypes from 'prop-types';

// material-ui
import { useTheme } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

// project imports
import MainCard from 'components/cards/MainCard';

// ==============================|| MY TASKS TABLE ||============================== //

export default function MyTasksTable({ data }) {
    const theme = useTheme();

    return (
        <MainCard
            title="My Tasks"
            secondary={
                <Button size="small" variant="text" color="primary">
                    View All
                </Button>
            }
            content={false}
        >
            <TableContainer>
                <Table sx={{ minWidth: 350 }} aria-label="my tasks table">
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ pl: 3 }}>TASK NAME</TableCell>
                            <TableCell>DUE DATE</TableCell>
                            <TableCell>PRIORITY</TableCell>
                            <TableCell>STATUS</TableCell>
                            {/* <TableCell align="right" sx={{ pr: 3 }}>
                                ACTION
                            </TableCell> */}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data.map((row) => (
                            <TableRow hover key={row.id}>
                                <TableCell sx={{ pl: 3 }}>
                                    <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                                        {row.name}
                                    </Typography>
                                </TableCell>
                                <TableCell>
                                    <Typography variant="body2" color="textSecondary">
                                        {row.dueDate}
                                    </Typography>
                                </TableCell>
                                <TableCell>
                                    <Chip
                                        label={row.priority}
                                        size="small"
                                        sx={{
                                            bgcolor:
                                                row.priority === 'High'
                                                    ? theme.palette.error.light
                                                    : row.priority === 'Medium'
                                                        ? theme.palette.primary.light
                                                        : theme.palette.success.light,
                                            color:
                                                row.priority === 'High'
                                                    ? theme.palette.error.dark
                                                    : row.priority === 'Medium'
                                                        ? theme.palette.primary.dark
                                                        : theme.palette.success.dark,
                                            borderRadius: '4px'
                                        }}
                                    />
                                </TableCell>
                                <TableCell>
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            color:
                                                row.status === 'In Progress'
                                                    ? theme.palette.warning.dark
                                                    : theme.palette.text.secondary,
                                            fontWeight: row.status === 'In Progress' ? 500 : 400
                                        }}
                                    >
                                        • {row.status}
                                    </Typography>
                                </TableCell>
                                {/* <TableCell align="right" sx={{ pr: 3 }}>
                                    <IconButton size="small">
                                        <EditOutlinedIcon fontSize="small" />
                                    </IconButton>
                                </TableCell> */}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </MainCard>
    );
}

MyTasksTable.propTypes = {
    data: PropTypes.array
};
