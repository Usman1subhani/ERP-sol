// AllCrewsTable.jsx
import React from 'react';
import { Card, CardBody, Typography, Button } from '@material-tailwind/react';
import { UserGroupIcon, PlusIcon } from '@heroicons/react/24/outline';

export const AllCrewsTable = ({ teams, onTeamSelect, onCreateTeamClick, selectedTeamId }) => {
    return (
        <Card className="h-full w-full bg-white shadow-sm border border-gray-200">
            <CardBody className="p-4">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <Typography variant="h5" color="blue-gray" className="font-bold">
                            All Crews
                        </Typography>
                    </div>
                    <Button
                        onClick={onCreateTeamClick}
                        size="sm"
                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white normal-case"
                    >
                        <PlusIcon className="h-4 w-4" />
                        New Crew
                    </Button>
                </div>

                <div className="flex flex-col gap-3">
                    {teams.map((team) => (
                        <div
                            key={team.id}
                            onClick={() => onTeamSelect(team)}
                            className={`
                                rounded-lg p-4 cursor-pointer transition-all border
                                ${selectedTeamId === team.id
                                    ? 'bg-blue-50 border-blue-200 shadow-sm'
                                    : 'bg-white hover:bg-gray-50 border-gray-200'
                                }
                            `}
                        >
                            <div className="flex justify-between items-start mb-1">
                                <div>
                                    <Typography variant="h6" color="blue-gray" className="font-semibold">
                                        {team.name}
                                    </Typography>
                                    <Typography className="text-gray-500 text-xs font-normal">
                                        {team.subtitle}
                                    </Typography>
                                </div>
                                <div className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-full">
                                    <UserGroupIcon className="h-3.5 w-3.5 text-gray-600" />
                                    <Typography className="text-gray-700 text-xs font-medium">
                                        {team.memberCount} Members
                                    </Typography>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </CardBody>
        </Card>
    );
};