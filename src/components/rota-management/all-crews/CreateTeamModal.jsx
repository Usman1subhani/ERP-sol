import React, { useState } from 'react';
import {
    Dialog,
    DialogHeader,
    DialogBody,
    DialogFooter,
    Button,
    Input,
    Textarea,
    Typography
} from '@material-tailwind/react';
import { XMarkIcon } from '@heroicons/react/24/outline';

export default function CreateTeamModal({ open, onClose, onCreate }) {
    const [name, setName] = useState('');
    const [subtitle, setSubtitle] = useState('');
    const [description, setDescription] = useState('');

    const handleSubmit = () => {
        if (!name) return;
        onCreate({ name, subtitle, description });
        setName('');
        setSubtitle('');
        setDescription('');
        onClose();
    };

    return (
        <Dialog open={open} handler={onClose} size="sm" className="bg-white">
            <DialogHeader className="flex justify-between items-center border-b border-gray-200">
                <Typography variant="h5" color="blue-gray">
                    Create New Crew
                </Typography>
                <XMarkIcon className="h-5 w-5 cursor-pointer text-gray-500 hover:text-gray-700" onClick={onClose} />
            </DialogHeader>
            <DialogBody className="flex flex-col gap-4 pt-4">
                <Input
                    label="Team Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    color="blue"
                />
                <Input
                    label="Subtitle (Short Description)"
                    value={subtitle}
                    onChange={(e) => setSubtitle(e.target.value)}
                    color="blue"
                />
                <Textarea
                    label="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    color="blue"
                />
            </DialogBody>
            <DialogFooter className="space-x-2 border-t border-gray-200">
                <Button variant="text" color="gray" onClick={onClose}>
                    Cancel
                </Button>
                <Button variant="gradient" color="blue" onClick={handleSubmit}>
                    Create Team
                </Button>
            </DialogFooter>
        </Dialog>
    );
}
