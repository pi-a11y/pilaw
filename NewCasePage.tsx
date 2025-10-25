
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Case, Client, User } from '../types';
import * as apiService from '../services/apiService';
import { BriefcaseIcon, UserGroupIcon, CurrencyEuroIcon } from '../components/icons';

const NewCasePage: React.FC = () => {
    const navigate = useNavigate();
    const [clients, setClients] = useState<Client[]>([]);
    const [users, setUsers] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Form state
    const [title, setTitle] = useState('');
    const [clientId, setClientId] = useState('');
    const [caseType, setCaseType] = useState('');
    const [lawyer, setLawyer] = useState('');
    const [amount, setAmount] = useState('');
    const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setIsLoading(true);
                const [fetchedClients, fetchedUsers] = await Promise.all([
                    apiService.getClients(),
                    apiService.getUsers(),
                ]);
                setClients(fetchedClients);
                setUsers(fetchedUsers.filter(u => u.name !== 'Admin User'));
                setError(null);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to load necessary data');
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !clientId || !caseType || !lawyer || !amount || !startDate) {
            setError('Please fill out all fields.');
            return;
        }
        setError(null);
        setIsSubmitting(true);

        const selectedClient = clients.find(c => c.id === clientId);
        if (!selectedClient) {
            setError('Invalid client selected.');
            setIsSubmitting(false);
            return;
        }

        const newCaseData: Omit<Case, 'id'> = {
            title,
            client_id: clientId,
            client_name: selectedClient.name,
            status: 'Ανοικτή',
            created_at: Date.now(),
            case_type: caseType,
            lawyer,
            amount: parseFloat(amount),
            start_date: startDate,
            end_date: null,
        };

        try {
            const createdCase = await apiService.createCase(newCaseData);
            navigate(`/case/${createdCase.id}`);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to create case.');
            setIsSubmitting(false);
        }
    };

    if (isLoading) {
        return <div className="flex justify-center items-center h-full"><div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500"></div></div>;
    }

    return (
        <div className="max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-sm">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Create New Case</h1>
                <p className="text-gray-600 mb-8">Fill in the details below to open a new case file.</p>

                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Case Details Section */}
                    <div className="p-6 border border-gray-200 rounded-lg">
                        <h2 className="text-lg font-semibold text-gray-700 flex items-center mb-6">
                            <BriefcaseIcon className="w-6 h-6 mr-3 text-blue-600" />
                            Case Details
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="title" className="block text-sm font-medium text-gray-700">Case Title</label>
                                <input type="text" id="title" value={title} onChange={e => setTitle(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" required />
                            </div>
                            <div>
                                <label htmlFor="caseType" className="block text-sm font-medium text-gray-700">Case Type</label>
                                <input type="text" id="caseType" value={caseType} onChange={e => setCaseType(e.target.value)} placeholder="e.g., Εμπορική Διαφορά" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" required />
                            </div>
                        </div>
                    </div>

                    {/* Client & Lawyer Section */}
                    <div className="p-6 border border-gray-200 rounded-lg">
                        <h2 className="text-lg font-semibold text-gray-700 flex items-center mb-6">
                            <UserGroupIcon className="w-6 h-6 mr-3 text-blue-600" />
                            Parties Involved
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="client" className="block text-sm font-medium text-gray-700">Client</label>
                                <select id="client" value={clientId} onChange={e => setClientId(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm" required>
                                    <option value="" disabled>Select a client</option>
                                    {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                </select>
                            </div>
                            <div>
                                <label htmlFor="lawyer" className="block text-sm font-medium text-gray-700">Lead Lawyer</label>
                                <select id="lawyer" value={lawyer} onChange={e => setLawyer(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm" required>
                                    <option value="" disabled>Select a lawyer</option>
                                    {users.map(u => <option key={u.id} value={u.name}>{u.name}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Financials & Dates Section */}
                    <div className="p-6 border border-gray-200 rounded-lg">
                        <h2 className="text-lg font-semibold text-gray-700 flex items-center mb-6">
                            <CurrencyEuroIcon className="w-6 h-6 mr-3 text-blue-600" />
                            Financials & Dates
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="amount" className="block text-sm font-medium text-gray-700">Case Value (€)</label>
                                <input type="number" id="amount" value={amount} onChange={e => setAmount(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" required />
                            </div>
                            <div>
                                <label htmlFor="startDate" className="block text-sm font-medium text-gray-700">Start Date</label>
                                <input type="date" id="startDate" value={startDate} onChange={e => setStartDate(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" required />
                            </div>
                        </div>
                    </div>

                    {error && <p className="text-sm text-red-600 text-center">{error}</p>}

                    <div className="flex justify-end pt-4">
                        <button type="submit" disabled={isSubmitting} className="w-full md:w-auto flex justify-center items-center px-8 py-3 bg-blue-600 text-white rounded-lg text-base font-medium hover:bg-blue-700 transition-colors shadow-sm disabled:bg-blue-300">
                            {isSubmitting ? 'Creating Case...' : 'Create Case'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default NewCasePage;
