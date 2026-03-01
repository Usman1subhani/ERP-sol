
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import IconButton from '@mui/material/IconButton';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

// icons
import MoreVertIcon from '@mui/icons-material/MoreVert';

// project imports
import { activeJobs } from './data';

const JobOpeningsTable = () => {
    return (
        <Card sx={{ p: 3, height: '100%', border: '1px solid', borderColor: 'divider' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Typography variant="h4">Active Job Openings</Typography>
                {/* <Button size="small" sx={{ textTransform: 'none' }}>View All</Button> */}
            </Stack>

            <TableContainer>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ pl: 0, color: 'text.secondary', fontWeight: 600, fontSize: '0.75rem' }}>JOB TITLE</TableCell>
                            <TableCell sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.75rem' }}>DEPARTMENT</TableCell>
                            <TableCell sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.75rem' }}>VACANCIES</TableCell>
                            <TableCell sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.75rem' }}>STATUS</TableCell>
                            {/* <TableCell align="right" sx={{ pr: 0, color: 'text.secondary', fontWeight: 600, fontSize: '0.75rem' }}>ACTION</TableCell> */}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {activeJobs.map((job) => (
                            <TableRow key={job.id}>
                                <TableCell sx={{ pl: 0 }}>
                                    <Typography variant="subtitle2" fontWeight="bold">{job.title}</Typography>
                                    <Typography variant="caption" color="textSecondary">{job.type}</Typography>
                                </TableCell>
                                <TableCell>
                                    <Typography variant="body2">{job.department}</Typography>
                                </TableCell>
                                <TableCell>
                                    <Typography variant="body2">{job.vacancies}</Typography>
                                </TableCell>
                                <TableCell>
                                    <Chip
                                        label={job.status}
                                        size="small"
                                        color={job.status === 'Active' ? 'success' : 'warning'}
                                        sx={{
                                            bgcolor: job.status === 'Active' ? 'success.light' : 'warning.light',
                                            color: job.status === 'Active' ? 'success.dark' : 'warning.dark',
                                            fontWeight: 600
                                        }}
                                    />
                                </TableCell>
                                {/* <TableCell align="right" sx={{ pr: 0 }}>
                                    <IconButton size="small">
                                        <MoreVertIcon fontSize="small" />
                                    </IconButton>
                                </TableCell> */}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Card>
    );
};

export default JobOpeningsTable;
