import React, { useState } from 'react';
import {
    Box,
    Paper,
    Typography,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    Button,
    TextField,
    InputAdornment,
    Select,
    MenuItem,
    TablePagination,
    IconButton
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import ViewListIcon from '@mui/icons-material/ViewList';
import CloseIcon from '@mui/icons-material/Close';

const HeaderCell = ({ children, align = 'left', sx = {} }) => (
    <TableCell align={align} sx={{
        fontWeight: 600,
        color: 'text.secondary',
        fontSize: '0.7rem',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        py: 1.5,
        ...sx
    }}>
        {children}
    </TableCell>
);

const getStatusStyle = (status) => {
    switch (status) {
        case 'Open': return { color: '#3b82f6', bgcolor: '#eff6ff' };
        case 'In Progress': return { color: '#f59e0b', bgcolor: '#fffbeb' };
        case 'Resolved': return { color: '#10b981', bgcolor: '#ecfdf5' };
        case 'Closed': return { color: '#64748b', bgcolor: '#f3f4f6' };
        default: return { color: '#64748b', bgcolor: '#f3f4f6' };
    }
};

const getPriorityStyle = (priority) => {
    switch (priority) {
        case 'Urgent': return { color: '#dc2626', bgcolor: '#fef2f2' };
        case 'High': return { color: '#f59e0b', bgcolor: '#fffbeb' };
        case 'Medium': return { color: '#3b82f6', bgcolor: '#eff6ff' };
        case 'Low': return { color: '#10b981', bgcolor: '#ecfdf5' };
        default: return { color: '#64748b', bgcolor: '#f3f4f6' };
    }
};

const TicketsTable = ({ tickets, onTicketClick }) => {
    const [statusFilter, setStatusFilter] = useState('All');
    const [priorityFilter, setPriorityFilter] = useState('High/Urgent');
    const [moduleFilter, setModuleFilter] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    const filteredTickets = tickets.filter(ticket => {
        const matchesStatus = statusFilter === 'All' || ticket.status === statusFilter;
        const matchesPriority = priorityFilter === 'High/Urgent' ?
            (ticket.priority === 'High' || ticket.priority === 'Urgent') :
            (priorityFilter === 'All' || ticket.priority === priorityFilter);
        const matchesModule = moduleFilter === 'All' || ticket.module === moduleFilter;
        const matchesSearch = ticket.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
            ticket.id.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesStatus && matchesPriority && matchesModule && matchesSearch;
    });

    const paginatedTickets = filteredTickets.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    return (
        <Paper sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider', overflow: 'hidden', bgcolor: 'white' }}>
            {/* Header */}
            <Box sx={{ p: 2.5, borderBottom: '1px solid', borderColor: 'divider' }}>
                {/* <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                    <Box>
                        <Typography variant="h5" sx={{ fontWeight: 800 }}>Support Tickets</Typography>
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                            Manage all enterprise-wide support requests across all modules.
                        </Typography>
                    </Box>
                    <Stack direction="row" spacing={1}>
                        <Button
                            variant="outlined"
                            size="small"
                            startIcon={<FileDownloadIcon />}
                            sx={{ textTransform: 'none', fontWeight: 700, borderRadius: 2 }}
                        >
                            Export CSV
                        </Button>
                        <Button
                            variant="outlined"
                            size="small"
                            startIcon={<ViewListIcon />}
                            sx={{ textTransform: 'none', fontWeight: 700, borderRadius: 2 }}
                        >
                            Views
                        </Button>
                    </Stack>
                </Stack> */}

                {/* Filters */}
                <Stack direction="row" spacing={2} alignItems="center">
                    <Select
                        size="small"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        sx={{ minWidth: 120, fontSize: '0.8rem' }}
                    >
                        <MenuItem value="All">Status: All</MenuItem>
                        <MenuItem value="Open">Open</MenuItem>
                        <MenuItem value="In Progress">In Progress</MenuItem>
                        <MenuItem value="Resolved">Resolved</MenuItem>
                        <MenuItem value="Closed">Closed</MenuItem>
                    </Select>

                    <Select
                        size="small"
                        value={priorityFilter}
                        onChange={(e) => setPriorityFilter(e.target.value)}
                        sx={{ minWidth: 150, fontSize: '0.8rem' }}
                    >
                        <MenuItem value="High/Urgent">Priority: High/Urgent</MenuItem>
                        <MenuItem value="All">All</MenuItem>
                        <MenuItem value="Urgent">Urgent</MenuItem>
                        <MenuItem value="High">High</MenuItem>
                        <MenuItem value="Medium">Medium</MenuItem>
                        <MenuItem value="Low">Low</MenuItem>
                    </Select>

                    <Select
                        size="small"
                        value={moduleFilter}
                        onChange={(e) => setModuleFilter(e.target.value)}
                        sx={{ minWidth: 120, fontSize: '0.8rem' }}
                    >
                        <MenuItem value="All">Module: All</MenuItem>
                        <MenuItem value="Fleet">Fleet</MenuItem>
                        <MenuItem value="HR">HR</MenuItem>
                        <MenuItem value="Finance">Finance</MenuItem>
                        <MenuItem value="General">General</MenuItem>
                    </Select>

                    {/* <IconButton size="small" sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 1.5 }}>
                        <FilterListIcon fontSize="small" />
                    </IconButton> */}

                    <Box sx={{ flex: 1 }} />

                    <TextField
                        size="small"
                        placeholder="Search by ID, subject, or requester..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        sx={{ width: 300, '& .MuiOutlinedInput-root': { borderRadius: 2, fontSize: '0.8rem' } }}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon fontSize="small" />
                                </InputAdornment>
                            )
                        }}
                    />
                </Stack>
            </Box>

            {/* Table */}
            <TableContainer>
                <Table>
                    <TableHead sx={{ bgcolor: 'grey.50' }}>
                        <TableRow>
                            <HeaderCell sx={{ pl: 3 }}>TICKET ID</HeaderCell>
                            <HeaderCell>SUBJECT</HeaderCell>
                            <HeaderCell>MODULE</HeaderCell>
                            <HeaderCell>PRIORITY</HeaderCell>
                            <HeaderCell>STATUS</HeaderCell>
                            <HeaderCell>LAST UPDATED</HeaderCell>
                            <HeaderCell align="right" sx={{ pr: 3 }}>ACTION</HeaderCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginatedTickets.map((ticket) => {
                            const statusStyle = getStatusStyle(ticket.status);
                            const priorityStyle = getPriorityStyle(ticket.priority);
                            return (
                                <TableRow
                                    key={ticket.id}
                                    hover
                                    sx={{
                                        '& td': { borderBottom: '1px solid #f9fafb', py: 2 },
                                        cursor: 'pointer'
                                    }}
                                    onClick={() => onTicketClick(ticket)}
                                >
                                    <TableCell sx={{ pl: 3 }}>
                                        <Typography variant="caption" sx={{ fontWeight: 800, color: 'primary.main' }}>
                                            {ticket.id}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="caption" sx={{ fontWeight: 600 }}>{ticket.subject}</Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            label={ticket.module}
                                            size="small"
                                            sx={{
                                                bgcolor: '#f1f5f9',
                                                color: 'text.primary',
                                                fontWeight: 700,
                                                fontSize: '0.65rem'
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            label={ticket.priority}
                                            size="small"
                                            sx={{
                                                bgcolor: priorityStyle.bgcolor,
                                                color: priorityStyle.color,
                                                fontWeight: 800,
                                                fontSize: '0.65rem'
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            label={ticket.status}
                                            size="small"
                                            sx={{
                                                bgcolor: statusStyle.bgcolor,
                                                color: statusStyle.color,
                                                fontWeight: 800,
                                                fontSize: '0.65rem',
                                                minWidth: 85
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                            {ticket.lastUpdated}
                                        </Typography>
                                    </TableCell>
                                    <TableCell align="right" sx={{ pr: 3 }}>
                                        <Button
                                            size="small"
                                            sx={{ textTransform: 'none', fontWeight: 700, fontSize: '0.7rem' }}
                                        >
                                            View Details
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* Pagination */}
            <Box sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                p: 2,
                borderTop: '1px solid',
                borderColor: 'divider'
            }}>
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                    Showing {filteredTickets.length > 0 ? page * rowsPerPage + 1 : 0}-{Math.min((page + 1) * rowsPerPage, filteredTickets.length)} of {filteredTickets.length} tickets
                </Typography>
                <TablePagination
                    component="div"
                    count={filteredTickets.length}
                    page={page}
                    onPageChange={handleChangePage}
                    rowsPerPage={rowsPerPage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    rowsPerPageOptions={[5, 10, 25]}
                    sx={{
                        '& .MuiTablePagination-selectLabel': { display: 'none' },
                        '& .MuiTablePagination-input': { mr: 2, ml: 0 },
                        borderBottom: 'none'
                    }}
                />
            </Box>
        </Paper>
    );
};

export default TicketsTable;
