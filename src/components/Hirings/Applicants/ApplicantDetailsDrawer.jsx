import React from 'react';
import {
    Drawer,
    Box,
    Typography,
    Stack,
    IconButton,
    Avatar,
    Chip,
    Divider,
    Button,
    TextField,
    Link
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import BusinessCenterOutlinedIcon from '@mui/icons-material/BusinessCenterOutlined';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import LinkIcon from '@mui/icons-material/Link';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import LaunchIcon from '@mui/icons-material/Launch';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import MapOutlinedIcon from '@mui/icons-material/MapOutlined';

const ApplicantDetailsDrawer = ({ open, onClose, applicant }) => {
    if (!applicant) return null;

    const pipelineStages = ['New', 'Under Review', 'Interview', 'Hired'];

    const getActiveStageIndex = (status) => {
        if (status === 'New') return 0;
        if (status === 'Under Review') return 1;
        if (status === 'Interview') return 2;
        if (status === 'Hired') return 3;
        if (status === 'Rejected') return -1;
        return 0;
    };

    const activeIndex = getActiveStageIndex(applicant.status);

    const PipelineStatus = () => (
        <Box sx={{ mb: 4 }}>
            <Typography variant="overline" sx={{ fontWeight: 800, color: 'text.secondary', mb: 2, display: 'block' }}>
                PIPELINE STATUS
            </Typography>
            <Stack direction="row" alignItems="center" spacing={0} sx={{ position: 'relative', px: 1 }}>
                {pipelineStages.map((stage, index) => (
                    <React.Fragment key={stage}>
                        <Stack alignItems="center" sx={{ flex: 1, position: 'relative', zIndex: 1 }}>
                            <Box
                                sx={{
                                    width: 32,
                                    height: 32,
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    bgcolor: index <= activeIndex ? 'primary.main' : '#f1f5f9',
                                    color: index <= activeIndex ? 'white' : 'text.disabled',
                                    border: '2px solid',
                                    borderColor: index <= activeIndex ? 'primary.main' : '#e2e8f0',
                                    transition: 'all 0.3s'
                                }}
                            >
                                {index < activeIndex ? <CheckCircleIcon sx={{ fontSize: 20 }} /> :
                                    index === activeIndex ? (stage === 'Interview' ? <CheckCircleIcon sx={{ fontSize: 20 }} /> : <Typography sx={{ fontWeight: 700, fontSize: 12 }}>{index + 1}</Typography>) :
                                        <Typography sx={{ fontWeight: 700, fontSize: 12 }}>{index + 1}</Typography>}
                            </Box>
                            <Typography
                                variant="caption"
                                sx={{
                                    mt: 1,
                                    fontWeight: index <= activeIndex ? 700 : 500,
                                    color: index <= activeIndex ? 'primary.main' : 'text.disabled'
                                }}
                            >
                                {stage === 'Hired' ? 'Offer' : stage.replace('Under ', '')}
                            </Typography>
                        </Stack>
                        {index < pipelineStages.length - 1 && (
                            <Box
                                sx={{
                                    height: 2,
                                    flex: 1,
                                    bgcolor: index < activeIndex ? 'primary.main' : '#e2e8f0',
                                    mt: -3,
                                    mx: -2,
                                    zIndex: 0
                                }}
                            />
                        )}
                    </React.Fragment>
                ))}
            </Stack>
        </Box>
    );

    const DocumentItem = ({ doc }) => (
        <Box
            sx={{
                p: 1.5,
                borderRadius: 2,
                border: '1px solid',
                borderColor: 'divider',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                mb: 1.5
            }}
        >
            <Stack direction="row" spacing={2} alignItems="center">
                <Box
                    sx={{
                        width: 40,
                        height: 40,
                        borderRadius: 1.5,
                        bgcolor: doc.type === 'pdf' ? '#fef2f2' : '#eff6ff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                >
                    {doc.type === 'pdf' ? (
                        <PictureAsPdfIcon sx={{ color: '#ef4444' }} />
                    ) : (
                        <LinkIcon sx={{ color: '#3b82f6' }} />
                    )}
                </Box>
                <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{doc.name}</Typography>
                    <Typography variant="caption" color="text.secondary">
                        {doc.type === 'pdf' ? `${doc.size} • Uploaded ${doc.date}` : doc.url}
                    </Typography>
                </Box>
            </Stack>
            <IconButton size="small">
                {doc.type === 'pdf' ? <FileDownloadOutlinedIcon fontSize="small" /> : <LaunchIcon fontSize="small" />}
            </IconButton>
        </Box>
    );

    const ContactInfo = () => (
        <Box sx={{ mb: 4 }}>
            <Typography variant="overline" sx={{ fontWeight: 800, color: 'text.secondary', mb: 2, display: 'block' }}>
                CONTACT INFORMATION
            </Typography>
            <Stack spacing={2}>
                <Stack direction="row" spacing={1.5} alignItems="center">
                    <EmailOutlinedIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
                    <Link href={`mailto:${applicant.contactInfo.email}`} color="primary" sx={{ fontWeight: 500, textDecoration: 'none' }}>
                        {applicant.contactInfo.email}
                    </Link>
                </Stack>
                <Stack direction="row" spacing={1.5} alignItems="center">
                    <PhoneOutlinedIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>{applicant.contactInfo.phone}</Typography>
                </Stack>
                <Stack direction="row" spacing={1.5} alignItems="center">
                    <MapOutlinedIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>{applicant.contactInfo.address}</Typography>
                </Stack>
            </Stack>
        </Box>
    );

    const InternalNotes = () => (
        <Box sx={{ mb: 4 }}>
            <Typography variant="overline" sx={{ fontWeight: 800, color: 'text.secondary', mb: 2, display: 'block' }}>
                INTERNAL NOTES
            </Typography>
            {applicant.notes.map((note, idx) => (
                <Box key={idx} sx={{ p: 2, bgcolor: note.color || '#f8fafc', borderRadius: 2, mb: 2, border: '1px solid', borderColor: note.color ? 'orange' : 'divider', borderStyle: 'dashed' }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 0.5 }}>{note.author}</Typography>
                    <Typography variant="body2" color="text.secondary">{note.content}</Typography>
                </Box>
            ))}
            <TextField
                fullWidth
                multiline
                rows={3}
                placeholder="Add a note..."
                variant="outlined"
                sx={{
                    '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                        bgcolor: 'white'
                    }
                }}
            />
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1 }}>
                <Button variant="contained" size="small" sx={{ textTransform: 'none', borderRadius: 1.5, bgcolor: '#f1f5f9', color: 'text.primary', '&:hover': { bgcolor: '#e2e8f0' }, boxShadow: 'none' }}>
                    Post Note
                </Button>
            </Box>
        </Box>
    );

    return (
        <Drawer
            anchor="right"
            open={open}
            onClose={onClose}
            PaperProps={{
                sx: { width: { xs: '100%', sm: 450 }, border: 'none', boxShadow: -5 }
            }}
        >
            <Box sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', bgcolor: '#fcfcfd' }}>
                {/* Close Button Only */}
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 1 }}>
                    <IconButton onClick={onClose} size="small">
                        <CloseIcon />
                    </IconButton>
                </Box>

                {/* Header Profile */}
                <Stack direction="row" spacing={2} sx={{ mb: 4 }}>
                    <Avatar src={applicant.img} sx={{ width: 64, height: 64, borderRadius: 2 }} />
                    <Box>
                        <Typography variant="h3" sx={{ fontWeight: 800, mb: 0.5 }}>{applicant.name}</Typography>
                        <Stack direction="row" spacing={1}>
                            <Chip
                                icon={<LocationOnOutlinedIcon sx={{ fontSize: '0.9rem !important' }} />}
                                label={applicant.location}
                                size="small"
                                sx={{ bgcolor: '#f1f5f9', fontWeight: 600, borderRadius: 1.5, height: 24 }}
                            />
                            <Chip
                                icon={<BusinessCenterOutlinedIcon sx={{ fontSize: '0.9rem !important' }} />}
                                label={applicant.experience}
                                size="small"
                                sx={{ bgcolor: '#f1f5f9', fontWeight: 600, borderRadius: 1.5, height: 24 }}
                            />
                        </Stack>
                    </Box>
                </Stack>

                <Box sx={{ flexGrow: 1, overflowY: 'auto', px: 0.5 }}>
                    <PipelineStatus />

                    <Box sx={{ mb: 4 }}>
                        <Typography variant="overline" sx={{ fontWeight: 800, color: 'text.secondary', mb: 2, display: 'block' }}>
                            DOCUMENTS
                        </Typography>
                        {applicant.documents.map((doc, idx) => (
                            <DocumentItem key={idx} doc={doc} />
                        ))}
                    </Box>

                    <ContactInfo />
                    <InternalNotes />
                </Box>

                {/* Footer Actions */}
                <Box sx={{ pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
                    <Stack direction="row" spacing={2}>
                        <Button
                            fullWidth
                            variant="outlined"
                            color="error"
                            sx={{ borderRadius: 2, height: 48, textTransform: 'none', fontWeight: 700, borderColor: '#fee2e2', color: '#ef4444', '&:hover': { bgcolor: '#fef2f2', borderColor: '#fecaca' } }}
                        >
                            Reject
                        </Button>
                        <Button
                            fullWidth
                            variant="contained"
                            sx={{ borderRadius: 2, height: 48, textTransform: 'none', fontWeight: 700, bgcolor: 'primary.main', boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)' }}
                        >
                            {activeIndex < 2 ? 'Advance to Review' : activeIndex === 2 ? 'Advance to Hire' : 'View Offer'}
                        </Button>
                    </Stack>
                </Box>
            </Box>
        </Drawer>
    );
};

export default ApplicantDetailsDrawer;
