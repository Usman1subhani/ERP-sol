import {
    Box,
    Typography,
    Button,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    Divider,
    Avatar,
    Chip,
    Paper,
    TableContainer,
    Stack
} from "@mui/material";
import {
    DeleteOutline as DeleteIcon,
    Add as AddIcon,
    Groups as GroupsIcon,
    AccessTime as ClockIcon,
    Person as PersonIcon,
    Block as BlockIcon,
    CheckCircle as CheckCircleIcon
} from "@mui/icons-material";

const CrewTable = ({ crew, employees, onAddMember, onDeleteCrew, onRemoveMember }) => {

    // Mock Data logic for display
    const supervisorId = crew.supervisorId || (crew.members.length > 0 ? crew.members[0] : null);
    const supervisor = employees.find(e => e.id === supervisorId);

    // Mock Next Shift
    const nextShift = "Mon, 08:00 AM";

    return (
        <Box>
            {/* Header Section */}
            <Box sx={{ mb: 4 }}>
                {/* Row 1: Title + Active + Buttons */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Typography variant="h4" fontWeight={700}>{crew.name}</Typography>
                        <Chip
                            label="Active"
                            size="small"
                            sx={{
                                bgcolor: '#ecfdf5',
                                color: '#059669',
                                fontWeight: 500,
                                borderRadius: '6px',
                                height: 24
                            }}
                        />
                    </Box>
                    <Box sx={{ display: 'flex', gap: 1.5 }}>
                        <Button
                            variant="outlined"
                            color="error"
                            startIcon={<DeleteIcon />}
                            sx={{
                                borderRadius: 2,
                                textTransform: 'none',
                                borderColor: '#fee2e2',
                                color: '#ef4444',
                                bgcolor: '#ffffff',
                                '&:hover': { bgcolor: '#fef2f2', borderColor: '#fecaca' }
                            }}
                            onClick={() => onDeleteCrew(crew.id)}
                        >
                            Delete
                        </Button>
                        <Button
                            variant="contained"
                            color="primary"
                            startIcon={<AddIcon />}
                            sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600 }}
                            onClick={onAddMember}
                        >
                            Add Member
                        </Button>
                    </Box>
                </Box>

                {/* Row 2: Description */}
                <Typography color="text.secondary" sx={{ maxWidth: '80%', mb: 4, lineHeight: 1.6 }}>
                    {crew.subtitle || "Manages tasks for this crew, ensuring smooth operations."}
                </Typography>

                {/* Row 3: Stats Grid */}
                <Box sx={{ display: 'flex', gap: 8, mb: 2 }}>
                    <Box>
                        <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ letterSpacing: 0.5 }}>TOTAL MEMBERS</Typography>
                        <Typography variant="h5" fontWeight={700} sx={{ mt: 0.5 }}>{crew.members.length}</Typography>
                    </Box>

                    <Box>
                        <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ letterSpacing: 0.5 }}>SUPERVISOR</Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mt: 0.5 }}>
                            {supervisor ? (
                                <>
                                    <Avatar src={supervisor.img} alt={supervisor.name} sx={{ width: 24, height: 24 }} />
                                    <Typography variant="body1" fontWeight={600}>{supervisor.name}</Typography>
                                </>
                            ) : (
                                <Typography variant="body1" color="text.secondary">-</Typography>
                            )}
                        </Box>
                    </Box>

                    <Box>
                        <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ letterSpacing: 0.5 }}>NEXT SHIFT</Typography>
                        <Typography variant="body1" fontWeight={600} sx={{ mt: 0.5 }}>{nextShift}</Typography>
                    </Box>
                </Box>
            </Box>

            <Divider sx={{ mb: 0 }} />

            {/* Table Section */}
            <TableContainer sx={{ mt: 0 }}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ color: 'text.secondary', fontWeight: 600, pl: 0, borderBottom: '1px solid #f0f0f0', fontSize: '0.75rem', py: 2 }}>MEMBER</TableCell>
                            <TableCell sx={{ color: 'text.secondary', fontWeight: 600, borderBottom: '1px solid #f0f0f0', fontSize: '0.75rem', py: 2 }}>ROLE</TableCell>
                            <TableCell sx={{ color: 'text.secondary', fontWeight: 600, borderBottom: '1px solid #f0f0f0', fontSize: '0.75rem', py: 2 }}>STATUS</TableCell>
                            <TableCell align="right" sx={{ color: 'text.secondary', fontWeight: 600, pr: 0, borderBottom: '1px solid #f0f0f0', fontSize: '0.75rem', py: 2 }}></TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {crew.members.length > 0 ? (
                            crew.members.map((memberId, index) => {
                                const user = employees.find((x) => x.id === memberId);
                                if (!user) return null;

                                // Mock Status Logic
                                const isOnline = index % 3 === 0;
                                const isStartingSoon = index % 3 === 1;

                                return (
                                    <TableRow key={memberId} hover sx={{ '& td': { borderBottom: '1px solid #f0f0f0' } }}>
                                        <TableCell sx={{ pl: 0, py: 2.5 }}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                                <Avatar src={user.img} alt={user.name} variant="rounded" sx={{ borderRadius: 2 }} />
                                                <Box>
                                                    <Typography variant="subtitle2" fontWeight={600}>{user.name}</Typography>
                                                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>{user.email}</Typography>
                                                </Box>
                                            </Box>
                                        </TableCell>
                                        <TableCell sx={{ py: 2.5 }}>
                                            <Chip
                                                label={user.role}
                                                size="small"
                                                variant="outlined"
                                                sx={{
                                                    borderColor: 'grey.200',
                                                    bgcolor: 'transparent',
                                                    color: 'text.primary',
                                                    fontWeight: 500,
                                                    borderRadius: 1
                                                }}
                                            />
                                        </TableCell>
                                        <TableCell sx={{ py: 2.5 }}>
                                            {isOnline ? (
                                                <Chip
                                                    icon={<CheckCircleIcon sx={{ fontSize: '14px !important' }} />}
                                                    label="On Shift"
                                                    size="small"
                                                    sx={{ bgcolor: 'transparent', color: 'success.main', fontWeight: 500, border: 'none', '& .MuiChip-icon': { color: 'success.main' } }}
                                                />
                                            ) : isStartingSoon ? (
                                                <Chip
                                                    icon={<ClockIcon sx={{ fontSize: '14px !important' }} />}
                                                    label="Starts in 2h"
                                                    size="small"
                                                    sx={{ bgcolor: 'transparent', color: 'text.secondary', fontWeight: 500, border: 'none' }}
                                                />
                                            ) : (
                                                <Chip
                                                    icon={<BlockIcon sx={{ fontSize: '14px !important' }} />}
                                                    label="Off Duty"
                                                    size="small"
                                                    sx={{ bgcolor: 'transparent', color: 'text.disabled', fontWeight: 500, border: 'none' }}
                                                />
                                            )}
                                        </TableCell>
                                        <TableCell align="right" sx={{ pr: 0, py: 2.5 }}>
                                            <Button
                                                size="small"
                                                color="inherit"
                                                startIcon={<DeleteIcon />}
                                                sx={{ color: 'text.secondary', '&:hover': { color: 'error.main', bgcolor: 'error.50' } }}
                                                onClick={() => onRemoveMember(crew.id, memberId)}
                                            >
                                                Remove
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                );
                            })
                        ) : (
                            <TableRow>
                                <TableCell colSpan={4} align="center" sx={{ py: 8, borderBottom: 'none' }}>
                                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
                                        <GroupsIcon sx={{ fontSize: 40, color: 'text.disabled' }} />
                                        <Typography color="text.secondary">No members in this crew</Typography>
                                    </Box>
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
};

export default CrewTable;
