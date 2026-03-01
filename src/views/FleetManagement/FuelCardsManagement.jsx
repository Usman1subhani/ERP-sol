import { useState, useMemo } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    MenuItem,
    Stack,
    Box
} from '@mui/material';

// material-ui
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';

// project imports
import FuelCardFilter from 'components/Fleet_Management/fleetCardManagement/FuelCardFilter';
import FuelCardList from 'components/Fleet_Management/fleetCardManagement/FuelCardList';
import FuelCardDetails from 'components/Fleet_Management/fleetCardManagement/FuelCardDetails';
import { GRID_SPACING } from 'config';

// data
import fuelCardsData from 'data/fuelCards';

const FuelCardsManagement = () => {
    // Data State
    const [cardsData, setCardsData] = useState(fuelCardsData);
    const [selectedCard, setSelectedCard] = useState(null);

    // Add Card Dialog State
    const [openAddDialog, setOpenAddDialog] = useState(false);
    const [newCard, setNewCard] = useState({
        cardNumber: '',
        driver: '',
        vehicle: '',
        provider: 'Shell',
        status: 'Active',
        monthlyLimit: '',
        expiry: ''
    });

    // Filter States
    const [searchQuery, setSearchQuery] = useState('');
    const [providerFilter, setProviderFilter] = useState('All');
    const [statusFilter, setStatusFilter] = useState('All');

    const handleCardSelect = (card) => {
        setSelectedCard(card);
    };

    const handleCloseDetails = () => {
        setSelectedCard(null);
    };

    const handleAddCard = () => {
        setOpenAddDialog(true);
    };

    const handleCloseAddDialog = () => {
        setOpenAddDialog(false);
        setNewCard({
            cardNumber: '',
            driver: '',
            vehicle: '',
            provider: 'Shell',
            status: 'Active',
            monthlyLimit: '',
            expiry: ''
        });
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewCard(prev => ({ ...prev, [name]: value }));
    };

    const handleSaveCard = () => {
        const newCardEntry = {
            id: `8821-${Math.floor(Math.random() * 10000)}`,
            ...newCard,
            monthlyLimit: parseFloat(newCard.monthlyLimit) || 0,
            monthlySpend: 0,
            fuelVolume: 0,
            lastRefill: 'N/A',
            location: 'N/A',
            fuelType: 'Diesel' // Default
        };
        setCardsData(prev => [newCardEntry, ...prev]);
        handleCloseAddDialog();
    };

    // Filter Logic
    // Filter Logic
    const filteredCards = useMemo(() => {
        return cardsData.filter((card) => {
            const matchesSearch =
                card.cardNumber.includes(searchQuery) ||
                card.driver.toLowerCase().includes(searchQuery.toLowerCase()) ||
                card.vehicle.toLowerCase().includes(searchQuery.toLowerCase());

            const matchesProvider = providerFilter === 'All' || card.provider === providerFilter;
            const matchesStatus = statusFilter === 'All' || card.status === statusFilter;

            return matchesSearch && matchesProvider && matchesStatus;
        });
    }, [cardsData, searchQuery, providerFilter, statusFilter]);

    return (
        <>
            <Grid container spacing={GRID_SPACING}>
                <Grid size={{ xs: 12 }}>
                    <FuelCardFilter
                        searchQuery={searchQuery}
                        onSearchChange={setSearchQuery}
                        provider={providerFilter}
                        onProviderChange={setProviderFilter}
                        status={statusFilter}
                        onStatusChange={setStatusFilter}
                        onAddCard={handleAddCard}
                    />
                </Grid>
                <Grid size={{ xs: 12 }}>
                    <Grid container spacing={GRID_SPACING}>
                        {/* List Section */}
                        <Grid size={{ xs: 12, md: selectedCard ? 8 : 12 }} sx={{ transition: 'all 0.3s ease' }}>
                            <Paper sx={{ width: '100%', mb: 2 }}>
                                <FuelCardList
                                    cards={filteredCards}
                                    onSelectCard={handleCardSelect}
                                    selectedCardId={selectedCard?.id}
                                />
                            </Paper>
                        </Grid>

                        {/* Details Side Panel */}
                        {selectedCard && (
                            <Grid size={{ xs: 12, md: 4 }} sx={{ animation: 'slideInRight 0.3s ease' }}>
                                <FuelCardDetails card={selectedCard} onClose={handleCloseDetails} />
                            </Grid>
                        )}
                    </Grid>
                </Grid>
            </Grid>
            {/* Add Card Dialog */}
            <Dialog open={openAddDialog} onClose={handleCloseAddDialog} maxWidth="sm" fullWidth>
                <DialogTitle>Add New Fuel Card</DialogTitle>
                <DialogContent>
                    <Box component="form" sx={{ mt: 1 }}>
                        <Grid container spacing={2}>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <TextField
                                    fullWidth
                                    label="Card Number (Last 4 Digits)"
                                    name="cardNumber"
                                    value={newCard.cardNumber}
                                    onChange={handleInputChange}
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <TextField
                                    fullWidth
                                    label="Driver Name"
                                    name="driver"
                                    value={newCard.driver}
                                    onChange={handleInputChange}
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <TextField
                                    fullWidth
                                    label="Vehicle"
                                    name="vehicle"
                                    value={newCard.vehicle}
                                    onChange={handleInputChange}
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <TextField
                                    fullWidth
                                    label="Expiry (MM/YY)"
                                    name="expiry"
                                    value={newCard.expiry}
                                    onChange={handleInputChange}
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <TextField
                                    select
                                    fullWidth
                                    label="Provider"
                                    name="provider"
                                    value={newCard.provider}
                                    onChange={handleInputChange}
                                >
                                    <MenuItem value="Shell">Shell</MenuItem>
                                    <MenuItem value="BP">BP</MenuItem>
                                    <MenuItem value="Total">Total</MenuItem>
                                </TextField>
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <TextField
                                    select
                                    fullWidth
                                    label="Status"
                                    name="status"
                                    value={newCard.status}
                                    onChange={handleInputChange}
                                >
                                    <MenuItem value="Active">Active</MenuItem>
                                    <MenuItem value="Blocked">Blocked</MenuItem>
                                    <MenuItem value="Expiring">Expiring</MenuItem>
                                </TextField>
                            </Grid>
                            <Grid size={{ xs: 12 }}>
                                <TextField
                                    fullWidth
                                    label="Monthly Limit ($)"
                                    name="monthlyLimit"
                                    type="number"
                                    value={newCard.monthlyLimit}
                                    onChange={handleInputChange}
                                />
                            </Grid>
                        </Grid>
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseAddDialog} color="secondary">Cancel</Button>
                    <Button onClick={handleSaveCard} variant="contained" color="primary">Add Card</Button>
                </DialogActions>
            </Dialog>

        </>
    );
};

export default FuelCardsManagement;
