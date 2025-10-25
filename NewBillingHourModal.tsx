
import React, { useState } from 'react';
import type { BillingHour, User } from '../types';
import Modal from './Modal';
import * as apiService from '../services/apiService';

interface NewBillingHourModalProps {
    isOpen: boolean;
    onClose: () => void;
    caseId: string;
    users: User[];
    onBillingHourCreated: (newBillingHour: BillingHour) => void;
}

const NewBillingHourModal: React.FC<NewBillingHourModalProps> = ({ isOpen, onClose, caseId, users, onBillingHourCreated }) => {
    const [userId, setUserId] = useState('');
    const [hours, setHours] = useState('');
    const [rate, setRate] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [description, setDescription] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!userId || !hours || !rate || !date || !description) {
            setError('Please fill out all required fields.');
            return;
        }
        setError(null);
        setIsSubmitting(true);

        const selectedUser = users.find(u => u.id === userId);
        if (!selectedUser) {
            setError('Invalid user selected.');
            setIsSubmitting(false);
            return;
        }

        const newBillingData: Omit<BillingHour, 'id'> = {
            case_id: caseId,
            user_id: userId,
            user_name: selectedUser.name,
            hours: parseFloat(hours),
            rate: parseFloat(rate),
            date,
            description,
        };

        try {
            const createdBillingHour = await apiService.createBillingHour(newBillingData);
            onBillingHourCreated(createdBillingHour);
            onClose();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to log hours.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Log Billing Hours">
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700">Work Description</label>
                    <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" required />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="user" className="block text-sm font-medium text-gray-700">Lawyer</label>
                        <select id="user" value={userId} onChange={(e) => setUserId(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm" required>
                            <option value="" disabled>Select a lawyer</option>
                            {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                        </select>
                    </div>
                     <div>
                        <label htmlFor="date" className="block text-sm font-medium text-gray-700">Date of Work</label>
                        <input type="date" id="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" required />
                    </div>
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="hours" className="block text-sm font-medium text-gray-700">Hours</label>
                        <input type="number" step="0.1" id="hours" value={hours} onChange={(e) => setHours(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" required />
                    </div>
                    <div>
                        <label htmlFor="rate" className="block text-sm font-medium text-gray-700">Hourly Rate (€)</label>
                        <input type="number" id="rate" value={rate} onChange={(e) => setRate(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" required />
                    </div>
                </div>
                {error && <p className="text-sm text-red-600">{error}</p>}
                <div className="flex justify-end space-x-4 pt-4">
                    <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50">Cancel</button>
                    <button type="submit" disabled={isSubmitting} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 disabled:bg-blue-300">{isSubmitting ? 'Saving...' : 'Log Hours'}</button>
                </div>
            </form>
        </Modal>
    );
};

export default NewBillingHourModal;
