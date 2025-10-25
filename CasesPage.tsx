
import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Case, User } from '../types';
import * as apiService from '../services/apiService';
import DataGrid, { ColumnDef } from '../components/DataGrid';
import { FilterIcon, ChevronDownIcon, DownloadIcon, ViewGridIcon } from '../components/icons';
import { ViewBoardsIcon as TableIcon } from '../components/icons'; // Using boards icon for table view
import CaseCard from '../components/CaseCard';
import CaseCharts from '../components/CaseCharts';

const caseColumns: ColumnDef<Case>[] = [
    { key: 'id', label: 'Αριθμός Υπόθεσης', sortable: true, cellClassName: 'font-medium text-gray-900' },
    { key: 'title', label: 'Τίτλος', sortable: true },
    { key: 'client_name', label: 'Πελάτης', sortable: true },
    { key: 'status', label: 'Κατάσταση', sortable: true },
    { key: 'case_type', label: 'Κατηγορία Υπόθεσης', sortable: true },
    { key: 'lawyer', label: 'Δικηγόρος', sortable: true },
    { key: 'amount', label: 'Amount', sortable: true, render: (item) => `€${(item.amount || 0).toLocaleString('el-GR')}` },
    { key: 'start_date', label: 'Ημ. Έναρξης', sortable: true },
    { key: 'end_date', label: 'Ημ. Λήξης', sortable: true, render: (item) => item.end_date || 'nan' },
];

type ViewMode = 'grid' | 'card';

const SummaryStat: React.FC<{ label: string; value: string | number }> = ({ label, value }) => (
    <div className="px-4 py-2">
        <p className="text-sm text-gray-500">{label}</p>
        <p className="text-4xl font-bold text-slate-800 tracking-tight mt-1">{value}</p>
    </div>
);

const CasesPage: React.FC = () => {
    const navigate = useNavigate();
    const [cases, setCases] = useState<Case[]>([]);
    const [users, setUsers] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [viewMode, setViewMode] = useState<ViewMode>('grid');

    // Filter states
    const [showFilters, setShowFilters] = useState(true);
    const [statusFilter, setStatusFilter] = useState('Όλες');
    const [typeFilter, setTypeFilter] = useState('Όλοι');
    const [lawyerFilter, setLawyerFilter] = useState('Όλοι');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                setIsLoading(true);
                const [fetchedCases, fetchedUsers] = await Promise.all([
                    apiService.getCases(),
                    apiService.getUsers(),
                ]);
                setCases(fetchedCases);
                setUsers(fetchedUsers.filter(u => u.name !== 'Admin User'));
                setError(null);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to fetch data');
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, []);

    const filteredCases = useMemo(() => {
        return cases.filter(c => {
            const statusMatch = statusFilter === 'Όλες' || c.status === statusFilter;
            const typeMatch = typeFilter === 'Όλοι' || c.case_type === typeFilter;
            const lawyerMatch = lawyerFilter === 'Όλοι' || c.lawyer === lawyerFilter;
            const searchMatch = searchTerm === '' || 
                                (c.title && c.title.toLowerCase().includes(searchTerm.toLowerCase())) ||
                                (c.client_name && c.client_name.toLowerCase().includes(searchTerm.toLowerCase()));
            return statusMatch && typeMatch && lawyerMatch && searchMatch;
        });
    }, [cases, statusFilter, typeFilter, lawyerFilter, searchTerm]);

    const caseTypes = useMemo(() => [...new Set(cases.map(c => c.case_type).filter(Boolean))], [cases]);

    const summaryStats = useMemo(() => {
        const openCases = cases.filter(c => c.status === 'Ανοικτή').length;
        const closedCases = cases.filter(c => c.status === 'Κλειστή').length;
        const totalValue = cases.reduce((acc, c) => acc + (c.amount || 0), 0);
        return { openCases, closedCases, totalValue };
    }, [cases]);

    const handleRowClick = (caseItem: Case) => {
        navigate(`/case/${caseItem.id}`);
    };

    if (isLoading) {
        return <div className="flex justify-center items-center h-full"><div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500"></div></div>;
    }

    if (error) {
        return <div className="text-center text-red-500 bg-red-100 p-4 rounded-lg">{error}</div>;
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-800">Υποθέσεις — Επισκόπηση</h1>
                <p className="text-sm text-gray-500 mt-1">Ενιαία προβολή υποθέσεων και δεικτών απόδοσης (KPI) — εναρμονισμένη με Forensics Lab UI.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
                <h2 className="text-lg font-semibold text-slate-800 mb-2">Σύνοψη</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-6 pt-4">
                    <SummaryStat label="Ανοικτές Υποθέσεις" value={summaryStats.openCases} />
                    <SummaryStat label="Κλειστές Υποθέσεις" value={summaryStats.closedCases} />
                    <SummaryStat label="Μέση Διάρκεια" value="—" />
                    <SummaryStat label="Συνολική Αξία" value={`€${summaryStats.totalValue.toLocaleString('de-DE')}`} />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded-lg shadow-sm">
                        <button onClick={() => setShowFilters(!showFilters)} className="w-full flex justify-between items-center p-4 border-b border-gray-200">
                            <div className="flex items-center gap-2">
                                <FilterIcon className="w-5 h-5 text-gray-500" />
                                <span className="font-semibold text-gray-700">Φίλτρα Αναζήτησης</span>
                            </div>
                            <ChevronDownIcon className={`w-5 h-5 text-gray-500 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
                        </button>
                        {showFilters && (
                            <div className="p-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-gray-700">Κατάσταση</label>
                                    <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
                                        <option>Όλες</option>
                                        <option>Ανοικτή</option>
                                        <option>Κλειστή</option>
                                        <option>Σε Έφεση</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-700">Τύπος Υπόθεσης</label>
                                    <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
                                        <option>Όλοι</option>
                                        {caseTypes.map(type => <option key={type}>{type}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-700">Δικηγόρος</label>
                                    <select value={lawyerFilter} onChange={e => setLawyerFilter(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
                                        <option>Όλοι</option>
                                        {users.map(user => <option key={user.id}>{user.name}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-700">Αναζήτηση</label>
                                    <input type="text" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} placeholder="Τίτλος ή πελάτης..." className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                                </div>
                            </div>
                        )}
                    </div>

                    <div>
                        <div className="flex justify-between items-center mb-4">
                            <div className="flex items-center bg-gray-200 p-1 rounded-lg">
                                <button onClick={() => setViewMode('grid')} className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${viewMode === 'grid' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
                                    <TableIcon className="w-5 h-5 inline-block mr-2" />
                                    Λίστα
                                </button>
                                <button onClick={() => setViewMode('card')} className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${viewMode === 'card' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
                                    <ViewGridIcon className="w-5 h-5 inline-block mr-2" />
                                    Κάρτες
                                </button>
                            </div>
                            <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-md">
                                <DownloadIcon className="w-5 h-5" />
                            </button>
                        </div>

                        {viewMode === 'grid' ? (
                            <DataGrid<Case> data={filteredCases} columns={caseColumns} onRowClick={handleRowClick} />
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                                {filteredCases.map(c => <CaseCard key={c.id} caseData={c} onCardClick={handleRowClick} />)}
                            </div>
                        )}
                    </div>
                </div>
                <div className="lg:col-span-1">
                    <CaseCharts cases={filteredCases} />
                </div>
            </div>
        </div>
    );
};

export default CasesPage;
