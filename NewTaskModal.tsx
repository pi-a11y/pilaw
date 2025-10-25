
import React, { useState } from 'react';
import type { Case, User, Task, TaskStatus, TaskPriority } from '../types';
import Modal from './Modal';
import * as apiService from '../services/apiService';

interface NewTaskModalProps {
    isOpen: boolean;
    onClose: () => void;
    onTaskCreated: (newTask: Task) => void;
    cases: Case[];
    users: User[];
}

const NewTaskModal: React.FC<NewTaskModalProps> = ({ isOpen, onClose, onTaskCreated, cases, users }) => {
    const [title, setTitle] = useState('');
    const [caseId, setCaseId] = useState('');
    const [assigneeId, setAssigneeId] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [priority, setPriority] = useState<TaskPriority>('Medium');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !caseId || !assigneeId || !dueDate) {
            setError('Please fill out all required fields.');
            return;
        }
        setError(null);
        setIsSubmitting(true);

        const selectedCase = cases.find(c => c.id === caseId);
        const selectedUser = users.find(u => u.id === assigneeId);

        if (!selectedCase || !selectedUser) {
            setError('Invalid case or assignee selected.');
            setIsSubmitting(false);
            return;
        }

        const newTaskData: Omit<Task, 'id'> = {
            title,
            caseId,
            caseTitle: selectedCase.title,
            clientId: selectedCase.clientId,
            clientName: selectedCase.clientName,
            creationDate: Date.now(),
            assigneeId,
            assigneeName: selectedUser.name,
            assigneeAvatar: selectedUser.avatar,
            dueDate,
            priority,
            status: 'To Do',
        };

        try {
            const createdTask = await apiService.createTask(newTaskData as Omit<Task, 'id' | 'creationDate' | 'clientId' | 'clientName'>);
            onTaskCreated(createdTask);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to create task.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Create New Task">
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700">Task Title</label>
                    <input
                        type="text"
                        id="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        required
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="case" className="block text-sm font-medium text-gray-700">Case</label>
                        <select id="case" value={caseId} onChange={(e) => setCaseId(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" required>
                            <option value="" disabled>Select a case</option>
                            {cases.filter(c => c.status === 'Open').map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="assignee" className="block text-sm font-medium text-gray-700">Assign To</label>
                        <select id="assignee" value={assigneeId} onChange={(e) => setAssigneeId(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" required>
                            <option value="" disabled>Select a user</option>
                            {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700">Due Date</label>
                        <input type="date" id="dueDate" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" required />
                    </div>
                    <div>
                        <label htmlFor="priority" className="block text-sm font-medium text-gray-700">Priority</label>
                        <select id="priority" value={priority} onChange={(e) => setPriority(e.target.value as TaskPriority)} className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
                            <option>Low</option>
                            <option>Medium</option>
                            <option>High</option>
                            <option>None</option>
                        </select>
                    </div>
                </div>

                {error && <p className="text-sm text-red-600">{error}</p>}

                <div className="flex justify-end space-x-4 pt-4">
                    <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none">
                        Cancel
                    </button>
                    <button type="submit" disabled={isSubmitting} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300">
                        {isSubmitting ? 'Creating...' : 'Create Task'}
                    </button>
                </div>
            </form>
        </Modal>
    );
};

export default NewTaskModal;
