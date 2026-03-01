import { useState } from "react";
import { Box, Card, Typography, Divider } from "@mui/material";
import CrewList from "components/rota-management/all-crews/CrewList";
import CrewTable from "components/rota-management/all-crews/CrewTable";
import CreateCrewModal from "components/rota-management/all-crews/CreateCrewModal";
import { AddMemberModal } from "components/rota-management/all-crews/AddMemberModal";
import EMPLOYEES from '../../data/employees';

const RotaManagement = () => {
  const [crews, setCrews] = useState([
    {
      id: 'c1',
      name: "Alpha Team",
      subtitle: "Day Shift Supervisors",
      members: ['EMP-2045', 'EMP-2046', 'EMP-1890', 'EMP-2100']
    },
    {
      id: 'c2',
      name: "Bravo Team",
      subtitle: "Night Shift Drivers",
      members: ['EMP-2046', 'EMP-2100']
    }
  ]);

  const [selectedCrewId, setSelectedCrewId] = useState('c1');
  const selectedCrew = crews.find((c) => c.id === selectedCrewId);

  // Modal states
  const [openCreateCrew, setOpenCreateCrew] = useState(false);
  const [openAddMember, setOpenAddMember] = useState(false);

  return (
    <>
      <Card sx={{ borderRadius: 3, display: 'flex', overflow: 'hidden', minHeight: '80vh' }}>
        {/* LEFT: Crew List - 35% width approx */}
        <Box sx={{ width: '35%', borderRight: '1px solid', borderColor: 'divider', bgcolor: '#fff' }}>
          <Box sx={{ p: 2 }}>
            <CrewList
              crews={crews}
              employees={EMPLOYEES}
              selectedCrewId={selectedCrewId}
              onSelect={(id) => setSelectedCrewId(id)}
              setCrews={setCrews}
              onCreateCrew={() => setOpenCreateCrew(true)}
            />
          </Box>
        </Box>

        {/* RIGHT: Crew Table - 65% width approx */}
        <Box sx={{ flex: 1, p: 3, bgcolor: '#fff' }}>
          {selectedCrew ? (
            <CrewTable
              crew={selectedCrew}
              employees={EMPLOYEES}
              onAddMember={() => setOpenAddMember(true)}
              onDeleteCrew={(crewId) => {
                if (window.confirm('Are you sure you want to delete this crew?')) {
                  const newCrews = crews.filter(c => c.id !== crewId);
                  setCrews(newCrews);
                  setSelectedCrewId(newCrews.length > 0 ? newCrews[0].id : null);
                }
              }}
              onRemoveMember={(crewId, memberId) => {
                setCrews(crews.map(c =>
                  c.id === crewId
                    ? { ...c, members: c.members.filter(m => m !== memberId) }
                    : c
                ));
              }}
            />
          ) : (
            <div className="flex items-center justify-center h-full">
              <Typography className="text-gray-500">
                Select a crew from the left or create a new one
              </Typography>
            </div>
          )}
        </Box>
      </Card>

      {/* Create Crew Modal */}
      <CreateCrewModal
        open={openCreateCrew}
        onClose={() => setOpenCreateCrew(false)}
        onCreate={(newCrewData) => {
          const newCrew = {
            id: Date.now(),
            name: newCrewData.name,
            subtitle: newCrewData.subtitle,
            supervisorId: newCrewData.supervisorId, // Store supervisor
            members: [],
          };
          // If a supervisor was selected, automatically add them as a member? 
          // User didn't specify, but it makes sense. However, strictly following request:
          // Just "field ... whose going to be supervisor". 
          // I'll leave members empty unless logic dictates otherwise, but best to keep it simple.
          setCrews([...crews, newCrew]);
        }}
        employees={EMPLOYEES} // Pass employees for supervisor select
      />

      {/* Add Member Modal */}
      <AddMemberModal
        open={openAddMember}
        employees={EMPLOYEES.filter(emp => !selectedCrew?.members.includes(emp.id))}
        onAddMember={(members) => {
          setCrews(crews.map(c =>
            c.id === selectedCrewId
              ? {
                ...c,
                members: [...c.members, ...members.map(m => m.id)]
              }
              : c
          ));
        }}
        onClose={() => setOpenAddMember(false)}
      />
    </>
  );
};

export default RotaManagement;