import PropTypes from 'prop-types';

// material-ui
import { alpha } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';
import Box from '@mui/material/Box';

// project imports
import MainCard from './MainCard';

// ==============================|| REPORT CARD ||============================== //

export default function ReportCard({
  title,
  primaryValue,
  secondaryValue,
  footerType,
  progressValue,
  progressLabel,
  progressSecondaryLabel,
  tagLabel,
  color,
  iconPrimary: IconPrimary
}) {
  return (
    <MainCard>
      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
        <Stack sx={{ gap: 1 }}>
          <Stack direction="row" sx={{ alignItems: 'center', gap: 1 }}>
            <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 500 }}>
              {title}
            </Typography>
            {IconPrimary && <IconPrimary sx={{ color, fontSize: '1.25rem' }} />}
          </Stack>

          <Stack direction="row" sx={{ alignItems: 'baseline', gap: 1 }}>
            <Typography variant="h3" sx={{ fontWeight: 700 }}>
              {primaryValue}
            </Typography>
            {secondaryValue && (
              <Typography variant="body1" color="text.secondary">
                {secondaryValue}
              </Typography>
            )}
          </Stack>
        </Stack>
      </Stack>

      {/* Footer Content */}
      <Box sx={{ mt: 'auto' }}>
        {footerType === 'progress' && (
          <Stack sx={{ gap: 1 }}>
            <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="caption" color="text.secondary">
                {progressLabel}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {progressSecondaryLabel}
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={progressValue}
              sx={{
                height: 6,
                borderRadius: 4,
                backgroundColor: 'grey.200',
                '& .MuiLinearProgress-bar': {
                  backgroundColor: color,
                  borderRadius: 4
                }
              }}
            />
          </Stack>
        )}

        {footerType === 'tag' && (
          <Box
            sx={{
              display: 'inline-flex',
              bgcolor: alpha(color, 0.1),
              borderRadius: 1,
              px: 1.5,
              py: 0.5
            }}
          >
            <Typography variant="caption" sx={{ color: color, fontWeight: 500 }}>
              {tagLabel}
            </Typography>
          </Box>
        )}
      </Box>
    </MainCard>
  );
}

ReportCard.propTypes = {
  title: PropTypes.string,
  primaryValue: PropTypes.string,
  secondaryValue: PropTypes.string,
  footerType: PropTypes.oneOf(['progress', 'tag']),
  progressValue: PropTypes.number,
  progressLabel: PropTypes.string,
  progressSecondaryLabel: PropTypes.string,
  tagLabel: PropTypes.string,
  color: PropTypes.string,
  iconPrimary: PropTypes.elementType
};