
import React, { useState, useEffect } from 'react';
import type { Client } from '../types';
import * as apiService from '../services/apiService';
import { UserPlusIcon } from '../components/icons';
import DataGrid, { ColumnDef } from '../components/DataGrid';

const clientColumns: ColumnDef<Client>[] = [
    { key: 'name', label: 'Όνομα', sortable: true, cellClassName: 'font-medium text-gray-900' },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'phone', label: 'Τηλέφωνο', sortable: true },
    { key: 'caseCount', label: 'Υποθέσεις', sortable: true },
    { key: 'createdAt', label: 'Ημερομηνία Δημιουργίας', sortable: true, render: (item) => new Date(item.createdAt).toLocaleDateString('el-GR') },
];

const ClientsPage: React.FC = () => {
    const [clients, setClients] = useState<Client[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchClients = async () => {
            try {
                setIsLoading(true);
                const fetchedClients = await apiService.getClients();
                setClients(fetchedClients);
                setError(null);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to fetch clients');
            } finally {
                setIsLoading(false);
            }
        };
        fetchClients();
    }, []);

    return (
        <div className="bg-white p-8 rounded-lg shadow-sm">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Πελάτες (Clients)</h1>
                <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                    <UserPlusIcon className="w-5 h-5 mr-2" />
                    Νέος Πελάτης
                </button>
            </div>

            {isLoading && (
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500"></div>
                </div>
            )}

            {error && (
                <div className="text-center text-red-500 bg-red-100 p-4 rounded-lg">{error}</div>
            )}

            {!isLoading && !error && (
                <DataGrid<Client> data={clients} columns={clientColumns} />
            )}
        </div>
    );
};

export default ClientsPage;
