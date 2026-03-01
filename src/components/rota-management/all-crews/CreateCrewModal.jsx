// src/components/rota-management/all-crews/CreateCrewModal.jsx
import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Box,
  Avatar,
  Checkbox,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
  Divider,
  Chip,
  FormControl, // Added
  InputLabel, // Added
  Select,     // Added
  MenuItem    // Added
} from '@mui/material';

export default function CreateCrewModal({ open, onClose, employees = [], onCreate }) {
  const [name, setName] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [selected, setSelected] = useState([]);
  const [supervisorId, setSupervisorId] = useState(''); // Added state for supervisor

  // Reset state when opening (optional, or handle in parent)
  // For now simple internal state

  function toggleSelect(id) {
    setSelected(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));
  }

  function handleCreate() {
    if (!name.trim()) {
      alert('Please enter a team name');
      return;
    }

    onCreate({
      id: `c_${Date.now()}`,
      name: name.trim(),
      subtitle: subtitle.trim(),
      members: selected,
      supervisorId: supervisorId, // Pass supervisorId to onCreate
    });

    // Reset form
    setName('');
    setSubtitle('');
    setSelected([]);
    setSupervisorId(''); // Reset supervisorId
    onClose();
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle sx={{ fontWeight: 700 }}>
        Create New Crew
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          Add a name, description and pick members.
        </Typography>
      </DialogTitle>

      <DialogContent dividers>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 1 }}>
          <TextField
            label="Team Name"
            fullWidth
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. New Crew"
          />

          <TextField
            label="Short Subtitle"
            fullWidth
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            placeholder="e.g. Description of what this group is about"
          />

          {/* Supervisor Select Field */}
          <FormControl fullWidth>
            <InputLabel id="supervisor-select-label">Supervisor</InputLabel>
            <Select
              labelId="supervisor-select-label"
              id="supervisor-select"
              value={supervisorId}
              label="Supervisor"
              onChange={(e) => setSupervisorId(e.target.value)}
            >
              <MenuItem value="">
                <em>None</em>
              </MenuItem>
              {employees.map((emp) => (
                <MenuItem key={emp.id} value={emp.id}>
                  {emp.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Box>
            <Typography variant="subtitle2" sx={{ mb: 1.5, fontWeight: 600 }}>
              Select Members ({selected.length})
            </Typography>
            <Paper variant="outlined" sx={{ maxHeight: 300, overflow: 'auto' }}>
              <List dense>
                {employees.length > 0 ? (
                  employees.map((emp) => (
                    <React.Fragment key={emp.id}>
                      <ListItem button onClick={() => toggleSelect(emp.id)}>
                        <ListItemAvatar>
                          <Avatar src={emp.img} alt={emp.name}>
                            {emp.name.charAt(0)}
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={<Typography variant="subtitle2">{emp.name}</Typography>}
                          secondary={emp.role}
                        />
                        <ListItemSecondaryAction>
                          <Checkbox
                            edge="end"
                            checked={selected.includes(emp.id)}
                            onChange={() => toggleSelect(emp.id)}
                          />
                        </ListItemSecondaryAction>
                      </ListItem>
                      <Divider variant="inset" component="li" />
                    </React.Fragment>
                  ))
                ) : (
                  <ListItem>
                    <ListItemText primary="No employees available" />
                  </ListItem>
                )}
              </List>
            </Paper>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2.5 }}>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>
        <Button
          onClick={handleCreate}
          variant="contained"
          disabled={!name.trim()}
        >
          Create Team
        </Button>
      </DialogActions>
    </Dialog>
  );
}

// Added Paper import to fix the usage above
import { Paper } from '@mui/material';