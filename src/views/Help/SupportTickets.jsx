import React, { useState } from 'react';
import { Box } from '@mui/material';

// Project imports
import TicketsTable from 'components/Help/Tickets/TicketsTable';
import TicketDrawer from 'components/Help/Tickets/TicketDrawer';
import { TICKET_DATA } from 'components/Help/Tickets/ticketData';

const SupportTickets = () => {
    const [selectedTicket, setSelectedTicket] = useState(null);
    const [drawerOpen, setDrawerOpen] = useState(false);

    const handleTicketClick = (ticket) => {
        setSelectedTicket(ticket);
        setDrawerOpen(true);
    };

    const handleCloseDrawer = () => {
        setDrawerOpen(false);
        setTimeout(() => setSelectedTicket(null), 300);
    };

    return (
        <Box>
            <TicketsTable tickets={TICKET_DATA} onTicketClick={handleTicketClick} />
            <TicketDrawer
                open={drawerOpen}
                onClose={handleCloseDrawer}
                ticket={selectedTicket}
            />
        </Box>
    );
};

export default SupportTickets;
