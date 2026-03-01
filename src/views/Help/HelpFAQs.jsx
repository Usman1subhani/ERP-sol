import React from 'react';
import { Box, Grid } from '@mui/material';

// Project imports
import FAQSection from 'components/Help/FAQS/FAQSection';
import QuickNavigation from 'components/Help/FAQS/QuickNavigation';
import SupportContact from 'components/Help/FAQS/SupportContact';
import { FAQ_CATEGORIES, QUICK_NAVIGATION, FAQ_DATA } from 'components/Help/FAQS/data/faqData';

const HelpFAQs = () => {
    return (
        <Box sx={{ bgcolor: '#f8fafc', minHeight: '100vh', p: 3 }}>
            <Grid container spacing={3}>
                {/* Quick Navigation Sidebar */}
                <Grid size={{ xs: 12, md: 3 }}>
                    <QuickNavigation items={QUICK_NAVIGATION} />
                </Grid>

                {/* Main FAQ Section */}
                <Grid size={{ xs: 12, md: 9 }}>
                    <FAQSection categories={FAQ_CATEGORIES} faqs={FAQ_DATA} />
                    <SupportContact />
                </Grid>
            </Grid>
        </Box>
    );
};

export default HelpFAQs;
