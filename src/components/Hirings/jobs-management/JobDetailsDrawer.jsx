import React from 'react';
import {
    Drawer,
    Box,
    Typography,
    Stack,
    IconButton,
    Avatar,
    Chip,
    Button,
    Divider,
    Grid
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import BusinessCenterOutlinedIcon from '@mui/icons-material/BusinessCenterOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import TimelineOutlinedIcon from '@mui/icons-material/TimelineOutlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import BlockOutlinedIcon from '@mui/icons-material/BlockOutlined';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';

const JobDetailsDrawer = ({ open, onClose, job }) => {
    if (!job) return null;

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Published': return { bgcolor: '#ecfdf5', color: '#059669' };
            case 'Draft': return { bgcolor: '#f1f5f9', color: '#475569' };
            case 'Expiring': return { bgcolor: '#fff7ed', color: '#c2410c' };
            case 'Closed': return { bgcolor: '#fef2f2', color: '#dc2626' };
            default: return { bgcolor: '#f8fafc', color: '#64748b' };
        }
    };

    const InfoBox = ({ label, value, icon, avatar }) => (
        <Box sx={{ bgcolor: '#f8fafc', p: 2, borderRadius: 2, height: '100%', border: '1px solid', borderColor: 'divider' }}>
            <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600, display: 'block', mb: 1, textTransform: 'uppercase' }}>
                {label}
            </Typography>
            <Stack direction="row" spacing={1.5} alignItems="center">
                {avatar ? <Avatar src={avatar} sx={{ width: 24, height: 24 }} /> : icon}
                <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>{value}</Typography>
            </Stack>
        </Box>
    );

    return (
        <Drawer
            anchor="right"
            open={open}
            onClose={onClose}
            PaperProps={{
                sx: { width: { xs: '100%', sm: 500 }, border: 'none', boxShadow: -5 }
            }}
        >
            <Box sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
                {/* Header */}
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                    <Box>
                        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                            <Typography variant="h3" sx={{ fontWeight: 800 }}>{job.title}</Typography>
                            <Chip
                                label={job.status === 'Published' ? 'Open' : job.status}
                                size="small"
                                sx={{ ...getStatusStyle(job.status), fontWeight: 700, borderRadius: 1.5 }}
                            />
                        </Stack>
                        <Stack direction="row" spacing={2} color="text.secondary">
                            <Stack direction="row" spacing={0.5} alignItems="center">
                                <BusinessCenterOutlinedIcon sx={{ fontSize: '1rem' }} />
                                <Typography variant="caption" sx={{ fontWeight: 500 }}>{job.department} Dept</Typography>
                            </Stack>
                            <Typography variant="caption" sx={{ fontWeight: 500 }}>•</Typography>
                            <Stack direction="row" spacing={0.5} alignItems="center">
                                <LocationOnOutlinedIcon sx={{ fontSize: '1rem' }} />
                                <Typography variant="caption" sx={{ fontWeight: 500 }}>{job.location}</Typography>
                            </Stack>
                        </Stack>
                    </Box>
                    <IconButton onClick={onClose} size="small" sx={{ color: 'text.secondary' }}>
                        <CloseIcon />
                    </IconButton>
                </Stack>

                <Divider sx={{ mb: 3 }} />

                {/* Details Content */}
                <Box sx={{ flexGrow: 1, overflowY: 'auto', pr: 1 }}>
                    {/* Quick Info Grid */}
                    <Grid container spacing={2} sx={{ mb: 4 }}>
                        <Grid size={6}>
                            <InfoBox label="Reporting Manager" value={job.hiringManager.name} avatar={job.hiringManager.img} />
                        </Grid>
                        <Grid size={6}>
                            <InfoBox label="Openings" value={`${job.openings} Position${job.openings > 1 ? 's' : ''}`} />
                        </Grid>
                        <Grid size={6}>
                            <InfoBox label="Job Type" value={job.type} />
                        </Grid>
                        <Grid size={6}>
                            <InfoBox label="Applicants" value={`${job.applicantCount} candidates`} />
                        </Grid>
                    </Grid>

                    {/* Responsibilities */}
                    <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 1.5, display: 'flex', alignItems: 'center' }}>
                        RESPONSIBILITIES
                    </Typography>
                    <Typography variant="body2" color="textSecondary" sx={{ lineHeight: 1.7, mb: 4 }}>
                        {job.responsibilities}
                    </Typography>

                    {/* Requirements & Skills */}
                    <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 2, display: 'flex', alignItems: 'center' }}>
                        REQUIREMENTS & SKILLS
                    </Typography>

                    <Stack spacing={2.5} sx={{ mb: 4 }}>
                        <Stack direction="row" spacing={2} alignItems="flex-start">
                            <Box sx={{ p: 1, bgcolor: '#eff6ff', borderRadius: 1.5, color: '#2563eb' }}>
                                <SchoolOutlinedIcon fontSize="small" />
                            </Box>
                            <Box>
                                <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 700, textTransform: 'uppercase' }}>Education</Typography>
                                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{job.requirements.education}</Typography>
                            </Box>
                        </Stack>

                        <Stack direction="row" spacing={2} alignItems="flex-start">
                            <Box sx={{ p: 1, bgcolor: '#eff6ff', borderRadius: 1.5, color: '#2563eb' }}>
                                <TimelineOutlinedIcon fontSize="small" />
                            </Box>
                            <Box>
                                <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 700, textTransform: 'uppercase' }}>Experience Level</Typography>
                                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{job.requirements.experience}</Typography>
                            </Box>
                        </Stack>
                    </Stack>

                    {/* Skills Checklist */}
                    <Box sx={{ bgcolor: '#f8fafc', p: 2.5, borderRadius: 2, border: '1px solid', borderColor: 'divider', mb: 4 }}>
                        <Stack spacing={1.5}>
                            {job.requirements.skills.map((skill, index) => (
                                <Stack key={index} direction="row" spacing={1.5} alignItems="center">
                                    <CheckCircleOutlineIcon sx={{ color: '#2563eb', fontSize: '1.25rem' }} />
                                    <Typography variant="body2" sx={{ fontWeight: 500 }}>{skill}</Typography>
                                </Stack>
                            ))}
                        </Stack>
                    </Box>

                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 2 }}>
                        <Typography variant="caption" color="textSecondary">
                            Posted on <strong>{job.postedDate}</strong>
                        </Typography>
                        <Typography variant="caption" color="textSecondary">
                            Closing on <strong>{job.deadline}</strong>
                        </Typography>
                    </Stack>
                </Box>

                {/* Footer Actions */}
                <Stack spacing={2} sx={{ mt: 2 }}>
                    <Button
                        variant="contained"
                        fullWidth
                        startIcon={<DescriptionOutlinedIcon />}
                        sx={{ borderRadius: 2, py: 1.5, textTransform: 'none', fontWeight: 700 }}
                    >
                        View Applications ({job.applicantCount})
                    </Button>
                    <Stack direction="row" spacing={2}>
                        <Button
                            variant="outlined"
                            fullWidth
                            startIcon={<EditOutlinedIcon />}
                            sx={{ borderRadius: 2, py: 1.25, textTransform: 'none', fontWeight: 600, color: 'text.primary', borderColor: 'divider' }}
                        >
                            Edit
                        </Button>
                        <Button
                            variant="outlined"
                            fullWidth
                            startIcon={<BlockOutlinedIcon />}
                            sx={{ borderRadius: 2, py: 1.25, textTransform: 'none', fontWeight: 600, color: 'text.primary', borderColor: 'divider' }}
                        >
                            Close Job
                        </Button>
                    </Stack>
                </Stack>
            </Box>
        </Drawer>
    );
};

export default JobDetailsDrawer;
