
import React, { useState } from 'react';
import type { Expense } from '../types';
import Modal from './Modal';
import * as apiService from '../services/apiService';

interface NewExpenseModalProps {
    isOpen: boolean;
    onClose: () => void;
    caseId: string;
    onExpenseCreated: (newExpense: Expense) => void;
}

const NewExpenseModal: React.FC<NewExpenseModalProps> = ({ isOpen, onClose, caseId, onExpenseCreated }) => {
    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [category, setCategory] = useState<Expense['category']>('Other');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!description || !amount || !date) {
            setError('Please fill out all required fields.');
            return;
        }
        setError(null);
        setIsSubmitting(true);

        const newExpenseData: Omit<Expense, 'id'> = {
            case_id: caseId,
            description,
            amount: parseFloat(amount),
            date,
            category,
        };

        try {
            const createdExpense = await apiService.createExpense(newExpenseData);
            onExpenseCreated(createdExpense);
            onClose();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to create expense.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Add New Expense">
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
                    <input type="text" id="description" value={description} onChange={(e) => setDescription(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" required />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="amount" className="block text-sm font-medium text-gray-700">Amount (€)</label>
                        <input type="number" id="amount" value={amount} onChange={(e) => setAmount(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" required />
                    </div>
                    <div>
                        <label htmlFor="date" className="block text-sm font-medium text-gray-700">Date</label>
                        <input type="date" id="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" required />
                    </div>
                </div>
                <div>
                    <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category</label>
                    <select id="category" value={category} onChange={(e) => setCategory(e.target.value as Expense['category'])} className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm">
                        <option>Filing Fees</option>
                        <option>Travel</option>
                        <option>Expert Witness</option>
                        <option>Other</option>
                    </select>
                </div>
                {error && <p className="text-sm text-red-600">{error}</p>}
                <div className="flex justify-end space-x-4 pt-4">
                    <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50">Cancel</button>
                    <button type="submit" disabled={isSubmitting} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 disabled:bg-blue-300">{isSubmitting ? 'Saving...' : 'Save Expense'}</button>
                </div>
            </form>
        </Modal>
    );
};

export default NewExpenseModal;
