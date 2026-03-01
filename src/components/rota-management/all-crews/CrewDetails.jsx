import React from 'react';
import { Card, Typography, Button, Avatar, Chip, IconButton } from '@material-tailwind/react';
import { TrashIcon, UserPlusIcon } from '@heroicons/react/24/outline';

export default function CrewDetails({ team, onDelete, onAddMember, onRemoveMember, onChangeRole }) {
    if (!team) return null;

    const getRoleColor = (role) => {
        switch (role) {
            case 'Shift Supervisor': return 'green';
            case 'Lead Technician': return 'blue';
            case 'Floor Manager': return 'amber';
            case 'Quality Assurance': return 'purple';
            default: return 'gray';
        }
    };

    return (
        <div className="flex flex-col gap-6 h-full">
            {/* Header Section */}
            <div className="flex flex-col gap-4 border-b border-gray-200 pb-6">
                <div>
                    <Typography variant="h3" color="blue-gray" className="font-bold">
                        {team.name}
                    </Typography>
                    <Typography className="text-gray-600 mt-1 font-normal text-lg">
                        {team.description || team.subtitle}
                    </Typography>
                </div>
                <div className="flex gap-3">
                    <Button
                        variant="text"
                        color="red"
                        className="bg-red-50 hover:bg-red-100 normal-case"
                        onClick={onDelete}
                    >
                        Delete Crew
                    </Button>
                    <Button
                        color="blue"
                        className="flex items-center gap-2 normal-case"
                        onClick={onAddMember}
                    >
                        <UserPlusIcon className="h-4 w-4" />
                        Add Members
                    </Button>
                </div>
            </div>

            {/* Members Table */}
            <Card className="h-full w-full overflow-hidden shadow-sm border border-gray-200">
                <table className="w-full min-w-max table-auto text-left">
                    <thead>
                        <tr className="border-b border-gray-200 bg-gray-50">
                            <th className="p-4">
                                <Typography variant="small" color="blue-gray" className="font-bold opacity-70">
                                    MEMBER
                                </Typography>
                            </th>
                            <th className="p-4">
                                <Typography variant="small" color="blue-gray" className="font-bold opacity-70">
                                    ROLE
                                </Typography>
                            </th>
                            <th className="p-4 text-right">
                                <Typography variant="small" color="blue-gray" className="font-bold opacity-70">
                                    ACTIONS
                                </Typography>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {team.members.length > 0 ? (
                            team.members.map((member, index) => {
                                const isLast = index === team.members.length - 1;
                                const classes = isLast ? "p-4" : "p-4 border-b border-gray-100";

                                return (
                                    <tr key={member.id} className="hover:bg-gray-50 transition-colors">
                                        <td className={classes}>
                                            <div className="flex items-center gap-4">
                                                <Avatar src={member.img} alt={member.name} size="md" variant="circular" />
                                                <div>
                                                    <Typography variant="small" color="blue-gray" className="font-semibold text-sm">
                                                        {member.name}
                                                    </Typography>
                                                    <Typography variant="small" className="font-normal text-gray-500">
                                                        {member.email}
                                                    </Typography>
                                                </div>
                                            </div>
                                        </td>
                                        <td className={classes}>
                                            <div className="w-max">
                                                <Chip
                                                    variant="ghost"
                                                    size="sm"
                                                    value={member.role}
                                                    color={getRoleColor(member.role)}
                                                    className="rounded-full capitalize font-medium"
                                                />
                                            </div>
                                        </td>
                                        <td className={classes}>
                                            <div className="flex justify-end gap-4">
                                                <Typography
                                                    as="a"
                                                    href="#"
                                                    variant="small"
                                                    color="blue-gray"
                                                    className="font-medium hover:text-blue-500 transition-colors"
                                                    onClick={(e) => { e.preventDefault(); /* Open role menu */ }}
                                                >
                                                    Change Role
                                                </Typography>
                                                <Typography
                                                    as="a"
                                                    href="#"
                                                    variant="small"
                                                    color="red"
                                                    className="font-medium hover:text-red-700 transition-colors"
                                                    onClick={(e) => { e.preventDefault(); onRemoveMember(member.id); }}
                                                >
                                                    Remove
                                                </Typography>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })
                        ) : (
                            <tr>
                                <td colSpan={3} className="p-8 text-center">
                                    <Typography className="text-gray-500 font-normal">
                                        No members in this team.
                                    </Typography>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </Card>
        </div>
    );
}
