import { useState } from "react";
import { Box, Button, TextField, Typography, List, ListItemButton, Stack } from "@mui/material";
import { Groups as CrewIcon } from "@mui/icons-material";

const CrewList = ({ crews, selectedCrewId, onSelect, setCrews, onCreateCrew }) => {
  const [search, setSearch] = useState("");

  const filteredCrews = crews.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box>
      <Box sx={{ mb: 2 }}>
        <Typography variant="h6" fontWeight={700}>All Crews</Typography>
      </Box>

      <Button
        variant="contained"
        color="primary"
        sx={{ borderRadius: 2, mb: 2, width: 'fit-content' }}
        onClick={onCreateCrew}
      >
        New Crew
      </Button>

      <TextField
        fullWidth
        size="small"
        placeholder="Find a crew by name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{
          mb: 2,
          '& .MuiOutlinedInput-root': {
            bgcolor: 'grey.50',
            '& fieldset': { borderColor: 'grey.200' }
          }
        }}
      />

      <List sx={{ maxHeight: "70vh", overflowY: "auto", px: 0 }}>
        {filteredCrews.map((crew) => {
          const isSelected = crew.id === selectedCrewId;
          return (
            <ListItemButton
              key={crew.id}
              selected={isSelected}
              onClick={() => onSelect(crew.id)}
              sx={{
                mb: 1,
                border: '1px solid',
                borderColor: isSelected ? 'primary.main' : 'transparent',
                bgcolor: isSelected ? 'primary.light' : 'transparent',
                '&.Mui-selected': { bgcolor: 'primary.50' }, // Lighter blue for selection
                '&:hover': { bgcolor: 'grey.50' }
              }}
            >
              <Stack direction="row" alignItems="center" spacing={2} width="100%">
                {/* Icon Box */}
                <Box
                  sx={{
                    p: 1.5,
                    borderRadius: 2,
                    bgcolor: isSelected ? 'primary.main' : 'grey.800', // Dark grey/black for unselected
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <CrewIcon fontSize="small" />
                </Box>

                {/* Text Content */}
                <Box sx={{ flex: 1 }}>
                  <Typography fontWeight={700} variant="body1" color="text.primary">
                    {crew.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                    {crew.subtitle}
                  </Typography>
                </Box>
                <Typography variant="caption" fontWeight={600} color="text.primary"
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                  {crew.members.length} Members
                </Typography>
              </Stack>
            </ListItemButton>
          );
        })}
      </List>
    </Box>
  );
};

export default CrewList;

