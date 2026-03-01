import React, { useState } from 'react';
import {
    Box,
    Paper,
    Typography,
    Stack,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Button,
    Tabs,
    Tab,
    TextField,
    InputAdornment,
    IconButton
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SearchIcon from '@mui/icons-material/Search';
import ThumbUpOutlinedIcon from '@mui/icons-material/ThumbUpOutlined';
import ThumbDownOutlinedIcon from '@mui/icons-material/ThumbDownOutlined';
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import ThermostatIcon from '@mui/icons-material/Thermostat';

const FAQSection = ({ categories, faqs }) => {
    const [activeCategory, setActiveCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [expanded, setExpanded] = useState(false);

    const handleChange = (panel) => (event, isExpanded) => {
        setExpanded(isExpanded ? panel : false);
    };

    const filteredFAQs = faqs.filter(faq => {
        const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
        const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const groupedFAQs = filteredFAQs.reduce((acc, faq) => {
        if (!acc[faq.module]) {
            acc[faq.module] = [];
        }
        acc[faq.module].push(faq);
        return acc;
    }, {});

    const getModuleIcon = (module) => {
        if (module.includes('Human')) return <BusinessCenterIcon sx={{ color: 'primary.main' }} />;
        if (module.includes('Fleet')) return <LocalShippingIcon sx={{ color: 'primary.main' }} />;
        if (module.includes('Finance')) return <AccountBalanceIcon sx={{ color: 'primary.main' }} />;
        if (module.includes('HTST')) return <ThermostatIcon sx={{ color: 'primary.main' }} />;
        return <BusinessCenterIcon sx={{ color: 'primary.main' }} />;
    };

    return (
        <Box>
            {/* Header */}
            <Box sx={{ textAlign: 'center', mb: 4 }}>
                <Typography variant="h3" sx={{ fontWeight: 800, mb: 2 }}>How can we help you today?</Typography>
                <TextField
                    fullWidth
                    placeholder="Search for questions, modules, or keywords..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    sx={{
                        maxWidth: 600,
                        mx: 'auto',
                        '& .MuiOutlinedInput-root': {
                            borderRadius: 3,
                            bgcolor: 'white'
                        }
                    }}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon />
                            </InputAdornment>
                        ),
                        endAdornment: (
                            <InputAdornment position="end">
                                <Button
                                    variant="contained"
                                    sx={{
                                        borderRadius: 2,
                                        textTransform: 'none',
                                        fontWeight: 700
                                    }}
                                >
                                    SEARCH
                                </Button>
                            </InputAdornment>
                        )
                    }}
                />
            </Box>

            {/* Category Tabs */}
            <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
                <Tabs
                    value={activeCategory}
                    onChange={(e, newValue) => setActiveCategory(newValue)}
                    sx={{
                        '& .MuiTab-root': {
                            textTransform: 'none',
                            fontWeight: 700,
                            fontSize: '0.9rem'
                        }
                    }}
                >
                    {categories.map((cat) => (
                        <Tab key={cat.id} label={cat.label} value={cat.id} />
                    ))}
                </Tabs>
            </Box>

            {/* FAQs by Module */}
            <Box>
                {Object.entries(groupedFAQs).map(([module, moduleFaqs]) => (
                    <Box key={module} sx={{ mb: 4 }}>
                        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                            {getModuleIcon(module)}
                            <Typography variant="h6" sx={{ fontWeight: 800 }}>{module}</Typography>
                        </Stack>

                        {moduleFaqs.map((faq) => (
                            <Accordion
                                key={faq.id}
                                expanded={expanded === `panel${faq.id}`}
                                onChange={handleChange(`panel${faq.id}`)}
                                sx={{
                                    mb: 1,
                                    borderRadius: 2,
                                    border: '1px solid',
                                    borderColor: 'divider',
                                    '&:before': { display: 'none' },
                                    boxShadow: 'none'
                                }}
                            >
                                <AccordionSummary
                                    expandIcon={<ExpandMoreIcon />}
                                    sx={{
                                        '& .MuiAccordionSummary-content': {
                                            my: 1.5
                                        }
                                    }}
                                >
                                    <Typography sx={{ fontWeight: 600 }}>{faq.question}</Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2, lineHeight: 1.7 }}>
                                        {faq.answer}
                                    </Typography>
                                    <Stack direction="row" spacing={1} alignItems="center">
                                        <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                                            Was this helpful?
                                        </Typography>
                                        <IconButton size="small" sx={{ color: 'success.main' }}>
                                            <ThumbUpOutlinedIcon fontSize="small" />
                                        </IconButton>
                                        <Typography variant="caption" sx={{ color: 'text.disabled' }}>Yes</Typography>
                                        <IconButton size="small" sx={{ color: 'error.main' }}>
                                            <ThumbDownOutlinedIcon fontSize="small" />
                                        </IconButton>
                                        <Typography variant="caption" sx={{ color: 'text.disabled' }}>No</Typography>
                                    </Stack>
                                </AccordionDetails>
                            </Accordion>
                        ))}
                    </Box>
                ))}
            </Box>
        </Box>
    );
};

export default FAQSection;
