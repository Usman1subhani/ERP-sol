
import { useTheme } from '@mui/material/styles';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import LinearProgress from '@mui/material/LinearProgress';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';

// icons
import FilterListIcon from '@mui/icons-material/FilterList';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

// project imports
import { candidatePipeline, recentCandidates } from './data';

const CandidatePipeline = () => {
    return (
        <Card sx={{ p: 3, height: '100%', border: '1px solid', borderColor: 'divider' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Typography variant="h4">Candidate Pipeline</Typography>
                <IconButton size="small">
                    <FilterListIcon fontSize="small" />
                </IconButton>
            </Stack>

            <Stack spacing={2} sx={{ mb: 4 }}>
                {candidatePipeline.map((stage, idx) => (
                    <Box key={idx}>
                        <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                            <Typography variant="body2">{stage.label}</Typography>
                            <Typography variant="body2" fontWeight="bold">{stage.value}</Typography>
                        </Stack>
                        <LinearProgress
                            variant="determinate"
                            value={(stage.value / 30) * 100}
                            sx={{
                                height: 6,
                                borderRadius: 1,
                                bgcolor: 'grey.100',
                                '& .MuiLinearProgress-bar': {
                                    bgcolor: stage.color,
                                    borderRadius: 1
                                }
                            }}
                        />
                    </Box>
                ))}
            </Stack>

            <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 2 }}>Recent Candidates</Typography>
            <Stack spacing={2}>
                {recentCandidates.map((candidate) => (
                    <Stack key={candidate.id} direction="row" alignItems="center" justifyContent="space-between">
                        <Stack direction="row" alignItems="center" spacing={2}>
                            <Avatar src={candidate.avatar} alt={candidate.name} />
                            <Box>
                                <Typography variant="subtitle2" fontWeight="600">{candidate.name}</Typography>
                                <Typography variant="caption" color="textSecondary">
                                    {candidate.role} • {candidate.stage}
                                </Typography>
                            </Box>
                        </Stack>
                        <IconButton size="small">
                            <ChevronRightIcon fontSize="small" />
                        </IconButton>
                    </Stack>
                ))}
            </Stack>

            <Button
                variant="outlined"
                fullWidth
                sx={{ mt: 3, textTransform: 'none', borderColor: 'divider', color: 'text.primary' }}
            >
                View All Candidates
            </Button>
        </Card>
    );
};

export default CandidatePipeline;
