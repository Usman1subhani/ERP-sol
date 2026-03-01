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
    Avatar,
    IconButton,
    InputAdornment,
    TextField,
    Button,
    TablePagination,
    MenuItem,
    Select,
    useTheme
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import DirectionsBusOutlineIcon from '@mui/icons-material/DirectionsBusOutlined';
import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined';

const getStatusStyle = (status) => {
    switch (status) {
        case 'Valid': return { color: '#059669', bgcolor: '#ecfdf5', label: 'Valid' };
        case 'Expiring': return { color: '#d97706', bgcolor: '#fffbeb', label: 'Expiring' };
        case 'Expired': return { color: '#dc2626', bgcolor: '#fef2f2', label: 'Expired' };
        default: return { color: '#4b5563', bgcolor: '#f3f4f6', label: status };
    }
};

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

const MiTable = ({ data }) => {
    const theme = useTheme();
    const [activeTab, setActiveTab] = useState('drivers');
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [docTypeFilter, setDocTypeFilter] = useState('All');
    const [statusFilter, setStatusFilter] = useState('All');
    const [tierFilter, setTierFilter] = useState('All');

    const rows = data[activeTab] || [];

    const handleTabChange = (tab) => {
        setActiveTab(tab);
        setPage(0);
    };

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const handleReset = () => {
        setDocTypeFilter('All');
        setStatusFilter('All');
        setTierFilter('All');
    };

    const paginatedData = rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

    return (
        <Paper sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider', overflow: 'hidden', bgcolor: 'white' }}>
            {/* Toolbar */}
            <Box sx={{ p: 2.5, borderBottom: '1px solid', borderColor: 'divider' }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Stack direction="row" spacing={1} sx={{ bgcolor: '#f8fafc', p: 0.5, borderRadius: 2.5 }}>
                        <Button
                            startIcon={<PersonOutlineIcon sx={{ fontSize: '1rem !important' }} />}
                            size="small"
                            onClick={() => handleTabChange('drivers')}
                            sx={{
                                textTransform: 'none', fontWeight: 700, borderRadius: 2, px: 2,
                                bgcolor: activeTab === 'drivers' ? 'white' : 'transparent',
                                color: activeTab === 'drivers' ? 'primary.main' : 'text.secondary',
                                boxShadow: activeTab === 'drivers' ? 1 : 0,
                                '&:hover': { bgcolor: activeTab === 'drivers' ? 'white' : 'action.hover' }
                            }}
                        >
                            Drivers
                        </Button>
                        <Button
                            startIcon={<DirectionsBusOutlineIcon sx={{ fontSize: '1rem !important' }} />}
                            size="small"
                            onClick={() => handleTabChange('vehicles')}
                            sx={{
                                textTransform: 'none', fontWeight: 700, borderRadius: 2, px: 2,
                                bgcolor: activeTab === 'vehicles' ? 'white' : 'transparent',
                                color: activeTab === 'vehicles' ? 'primary.main' : 'text.secondary',
                                boxShadow: activeTab === 'vehicles' ? 1 : 0,
                                '&:hover': { bgcolor: activeTab === 'vehicles' ? 'white' : 'action.hover' }
                            }}
                        >
                            Vehicles
                        </Button>
                        <Button
                            startIcon={<BadgeOutlinedIcon sx={{ fontSize: '1rem !important' }} />}
                            size="small"
                            onClick={() => handleTabChange('pas')}
                            sx={{
                                textTransform: 'none', fontWeight: 700, borderRadius: 2, px: 2,
                                bgcolor: activeTab === 'pas' ? 'white' : 'transparent',
                                color: activeTab === 'pas' ? 'primary.main' : 'text.secondary',
                                boxShadow: activeTab === 'pas' ? 1 : 0,
                                '&:hover': { bgcolor: activeTab === 'pas' ? 'white' : 'action.hover' }
                            }}
                        >
                            PAs
                        </Button>
                    </Stack>

                    <Stack direction="row" spacing={1.5} alignItems="center">
                        <TextField
                            size="small"
                            placeholder="Search name, ID or license..."
                            sx={{ width: 200, '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: '#f8fafc', fontSize: '0.8rem' } }}
                            InputProps={{
                                startAdornment: <InputAdornment position="start"><SearchIcon sx={{ fontSize: '1rem' }} color="disabled" /></InputAdornment>
                            }}
                        />
                        <IconButton
                            size="small"
                            onClick={handleReset}
                            sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 1.5, p: 0.6 }}
                        >
                            <RestartAltIcon sx={{ fontSize: '1.1rem' }} />
                        </IconButton>
                    </Stack>
                </Stack>

                <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mt: 2 }}>
                    {/* <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.secondary', fontSize: '0.65rem' }}>FILTER BY:</Typography> */}

                    <Select
                        size="small"
                        value={docTypeFilter}
                        onChange={(e) => setDocTypeFilter(e.target.value)}
                        sx={{
                            minWidth: 140,
                            fontSize: '0.75rem',
                            '& .MuiOutlinedInput-notchedOutline': { borderColor: 'divider' },
                            '& .MuiSelect-select': { py: 0.6, fontSize: '0.75rem' }
                        }}
                    >
                        <MenuItem value="All" sx={{ fontSize: '0.75rem' }}>Document Type: All</MenuItem>
                        <MenuItem value="License" sx={{ fontSize: '0.75rem' }}>License</MenuItem>
                        <MenuItem value="Certificate" sx={{ fontSize: '0.75rem' }}>Certificate</MenuItem>
                    </Select>

                    <Select
                        size="small"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        sx={{
                            minWidth: 120,
                            fontSize: '0.75rem',
                            '& .MuiOutlinedInput-notchedOutline': { borderColor: 'divider' },
                            '& .MuiSelect-select': { py: 0.6, fontSize: '0.75rem' }
                        }}
                    >
                        <MenuItem value="All" sx={{ fontSize: '0.75rem' }}>Status: All</MenuItem>
                        <MenuItem value="Valid" sx={{ fontSize: '0.75rem' }}>Valid</MenuItem>
                        <MenuItem value="Expiring" sx={{ fontSize: '0.75rem' }}>Expiring</MenuItem>
                        <MenuItem value="Expired" sx={{ fontSize: '0.75rem' }}>Expired</MenuItem>
                    </Select>

                    <Select
                        size="small"
                        value={tierFilter}
                        onChange={(e) => setTierFilter(e.target.value)}
                        sx={{
                            minWidth: 110,
                            fontSize: '0.75rem',
                            '& .MuiOutlinedInput-notchedOutline': { borderColor: 'divider' },
                            '& .MuiSelect-select': { py: 0.6, fontSize: '0.75rem' }
                        }}
                    >
                        <MenuItem value="All" sx={{ fontSize: '0.75rem' }}>Tier: All</MenuItem>
                        <MenuItem value="Tier 1" sx={{ fontSize: '0.75rem' }}>Tier 1</MenuItem>
                        <MenuItem value="Tier 2" sx={{ fontSize: '0.75rem' }}>Tier 2</MenuItem>
                    </Select>
                </Stack>
            </Box>

            <TableContainer>
                <Table>
                    <TableHead sx={{ bgcolor: 'grey.50' }}>
                        <TableRow>
                            <HeaderCell sx={{ pl: 3 }}>{activeTab.toUpperCase().slice(0, -1)} / ID</HeaderCell>
                            <HeaderCell>DOCUMENT</HeaderCell>
                            <HeaderCell>REF NUMBER</HeaderCell>
                            <HeaderCell>EXPIRY DATE</HeaderCell>
                            <HeaderCell>STATUS</HeaderCell>
                            <HeaderCell align="right" sx={{ pr: 3 }}>ACTIONS</HeaderCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginatedData.map((row) => {
                            const statusStyle = getStatusStyle(row.status);
                            return (
                                <TableRow key={row.id} hover sx={{ '& td': { borderBottom: '1px solid #f9fafb', py: 2 } }}>
                                    <TableCell sx={{ pl: 3 }}>
                                        <Stack direction="row" spacing={1.5} alignItems="center">
                                            {activeTab === 'vehicles' ? (
                                                <Avatar sx={{ width: 36, height: 36, bgcolor: '#f1f5f9', color: '#64748b' }}>
                                                    <DirectionsBusOutlineIcon fontSize="small" />
                                                </Avatar>
                                            ) : (
                                                <Avatar src={row.img} sx={{ width: 36, height: 36 }} />
                                            )}
                                            <Box>
                                                <Typography variant="subtitle2" sx={{ fontWeight: 700, lineHeight: 1.2 }}>{row.name}</Typography>
                                                <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>ID: {row.id}</Typography>
                                            </Box>
                                        </Stack>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>{row.docType}</Typography>
                                        <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 600 }}>{row.tier}</Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700 }}>{row.ref}</Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Box>
                                            <Typography variant="body2" sx={{ fontWeight: 700, color: row.status === 'Expired' ? '#dc2626' : row.status === 'Expiring' ? '#d97706' : 'text.primary' }}>
                                                {row.expiry}
                                            </Typography>
                                            {row.status === 'Expiring' && (
                                                <Typography variant="caption" sx={{ color: '#d97706', fontWeight: 600, display: 'block' }}>12 days left</Typography>
                                            )}
                                        </Box>
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            label={statusStyle.label}
                                            icon={<Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: 'currentColor', ml: 1 }} />}
                                            size="small"
                                            sx={{
                                                bgcolor: statusStyle.bgcolor,
                                                color: statusStyle.color,
                                                fontWeight: 800,
                                                fontSize: '0.65rem',
                                                borderRadius: 4,
                                                '& .MuiChip-label': { px: 1.5 },
                                                justifyContent: 'flex-start',
                                                minWidth: 85
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell align="right" sx={{ pr: 3 }}>
                                        <Stack direction="row" justifyContent="flex-end" spacing={0.5}>
                                            <IconButton size="small">
                                                {row.status === 'Valid' ? <MoreHorizIcon fontSize="small" /> :
                                                    row.status === 'Expiring' ? <NotificationsNoneIcon fontSize="small" sx={{ color: '#d97706' }} /> :
                                                        <DescriptionOutlinedIcon fontSize="small" sx={{ color: 'primary.main' }} />}
                                            </IconButton>
                                        </Stack>
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* Pagination Layer - Matches HubTable */}
            <Box sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                p: 2,
                borderTop: '1px solid',
                borderColor: 'divider'
            }}>
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                    Showing {rows.length > 0 ? page * rowsPerPage + 1 : 0}-{Math.min((page + 1) * rowsPerPage, rows.length)} of {rows.length} records
                </Typography>
                <TablePagination
                    component="div"
                    count={rows.length}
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

export default MiTable;
