
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { Case, Task, Document, Expense, BillingHour, User } from '../types';
import * as apiService from '../services/apiService';
import DataGrid, { ColumnDef } from '../components/DataGrid';
import { 
    TasksIcon, DocumentTextIcon, CurrencyEuroIcon, ClockIcon, GavelIcon, ScaleIcon, ChevronLeftIcon, PlusCircleIcon
} from '../components/icons';
import NewExpenseModal from '../components/NewExpenseModal';
import NewBillingHourModal from '../components/NewBillingHourModal';

type Tab = 'tasks' | 'documents' | 'expenses' | 'billing' | 'trials' | 'decisions';

const CaseDetailPage: React.FC = () => {
    const { caseId } = useParams<{ caseId: string }>();
    const [currentCase, setCurrentCase] = useState<Case | null>(null);
    const [tasks, setTasks] = useState<Task[]>([]);
    const [documents, setDocuments] = useState<Document[]>([]);
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [billingHours, setBillingHours] = useState<BillingHour[]>([]);
    const [users, setUsers] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<Tab>('tasks');
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        if (!caseId) {
            setError("Case ID is missing.");
            setIsLoading(false);
            return;
        }

        const fetchData = async () => {
            try {
                setIsLoading(true);
                const [caseData, tasksData, documentsData, expensesData, billingData, usersData] = await Promise.all([
                    apiService.getCaseById(caseId),
                    apiService.getTasksForCase(caseId),
                    apiService.getDocumentsForCase(caseId),
                    apiService.getExpensesForCase(caseId),
                    apiService.getBillingHoursForCase(caseId),
                    apiService.getUsers(),
                ]);
                setCurrentCase(caseData);
                setTasks(tasksData);
                setDocuments(documentsData);
                setExpenses(expensesData);
                setBillingHours(billingData);
                setUsers(usersData);
                setError(null);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to fetch case details');
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, [caseId]);

    const taskColumns: ColumnDef<Task>[] = [
        { key: 'title', label: 'Task', sortable: true, cellClassName: 'font-medium text-gray-900' },
        { key: 'assignee_name', label: 'Assignee', sortable: true },
        { key: 'due_date', label: 'Due Date', sortable: true },
        { key: 'status', label: 'Status', sortable: true },
        { key: 'priority', label: 'Priority', sortable: true },
    ];

    const documentColumns: ColumnDef<Document>[] = [
        { key: 'file_name', label: 'File Name', sortable: true, cellClassName: 'font-medium text-blue-600' },
        { key: 'doc_type', label: 'Type', sortable: true },
        { key: 'upload_date', label: 'Upload Date', sortable: true },
        { key: 'uploader', label: 'Uploader', sortable: true },
    ];

    const expenseColumns: ColumnDef<Expense>[] = [
        { key: 'date', label: 'Date', sortable: true },
        { key: 'description', label: 'Description', sortable: true, cellClassName: 'font-medium text-gray-900' },
        { key: 'category', label: 'Category', sortable: true },
        { key: 'amount', label: 'Amount', sortable: true, render: (item) => `€${(item.amount || 0).toLocaleString('el-GR')}` },
    ];

    const billingColumns: ColumnDef<BillingHour>[] = [
        { key: 'date', label: 'Date', sortable: true },
        { key: 'user_name', label: 'Lawyer', sortable: true },
        { key: 'description', label: 'Description', sortable: true, cellClassName: 'font-medium text-gray-900' },
        { key: 'hours', label: 'Hours', sortable: true },
        { key: 'rate', label: 'Rate', sortable: true, render: (item) => `€${(item.rate || 0)}/hr` },
        { key: 'total', label: 'Total', sortable: false, render: (item) => `€${((item.hours || 0) * (item.rate || 0)).toLocaleString('el-GR')}` },
    ];
    
    const renderActiveTabContent = () => {
        switch (activeTab) {
            case 'tasks': return <DataGrid<Task> data={tasks} columns={taskColumns} />;
            case 'documents': return <DataGrid<Document> data={documents} columns={documentColumns} />;
            case 'expenses': return <DataGrid<Expense> data={expenses} columns={expenseColumns} />;
            case 'billing': return <DataGrid<BillingHour> data={billingHours} columns={billingColumns} />;
            default: return <div className="text-center py-16 text-gray-500">This feature is coming soon.</div>;
        }
    };

    const TabButton: React.FC<{ tabName: Tab; icon: React.ReactNode; label: string }> = ({ tabName, icon, label }) => (
        <button
            onClick={() => setActiveTab(tabName)}
            className={`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                activeTab === tabName ? 'bg-blue-100 text-blue-700' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
            }`}
        >
            {icon}
            <span className="ml-2">{label}</span>
        </button>
    );

    if (isLoading) return <div className="flex justify-center items-center h-full"><div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500"></div></div>;
    if (error) return <div className="text-center text-red-500 bg-red-100 p-4 rounded-lg">{error}</div>;
    if (!currentCase) return <div className="text-center text-gray-500">Case not found.</div>;
    
    const statusColors: Record<Case['status'], string> = { 'Ανοικτή': 'bg-blue-100 text-blue-800', 'Κλειστή': 'bg-gray-100 text-gray-800', 'Σε Έφεση': 'bg-yellow-100 text-yellow-800' };

    return (
        <>
            <div className="space-y-6">
                <Link to="/cases" className="flex items-center text-sm font-medium text-gray-500 hover:text-gray-700 mb-2">
                    <ChevronLeftIcon className="w-5 h-5 mr-1" />
                    Back to All Cases
                </Link>
                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="flex flex-col md:flex-row justify-between md:items-center">
                        <div>
                            <p className="text-sm font-semibold text-gray-500">{currentCase.id}</p>
                            <h1 className="text-3xl font-bold text-gray-800">{currentCase.title}</h1>
                            <p className="text-md text-gray-500 mt-1">Client: {currentCase.client_name}</p>
                        </div>
                        <div className="mt-4 md:mt-0 flex items-center gap-4">
                            <span className={`text-sm font-bold px-3 py-1.5 rounded-full ${statusColors[currentCase.status]}`}>{currentCase.status}</span>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm">
                    <div className="p-2 border-b border-gray-200 flex justify-between items-center">
                        <div className="flex items-center space-x-1 sm:space-x-2 overflow-x-auto">
                            <TabButton tabName="tasks" icon={<TasksIcon className="w-4 h-4" />} label="Tasks" />
                            <TabButton tabName="documents" icon={<DocumentTextIcon className="w-4 h-4" />} label="Documents" />
                            <TabButton tabName="expenses" icon={<CurrencyEuroIcon className="w-4 h-4" />} label="Expenses" />
                            <TabButton tabName="billing" icon={<ClockIcon className="w-4 h-4" />} label="Billing Hours" />
                            <TabButton tabName="trials" icon={<GavelIcon className="w-4 h-4" />} label="Trials" />
                            <TabButton tabName="decisions" icon={<ScaleIcon className="w-4 h-4" />} label="Decisions" />
                        </div>
                        {(activeTab === 'expenses' || activeTab === 'billing') && (
                             <button onClick={() => setIsModalOpen(true)} className="flex items-center px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm whitespace-nowrap ml-4">
                                <PlusCircleIcon className="w-5 h-5 mr-1" />
                                Add New
                            </button>
                        )}
                    </div>
                    <div className="p-4">
                        {renderActiveTabContent()}
                    </div>
                </div>
            </div>
            {isModalOpen && activeTab === 'expenses' && (
                <NewExpenseModal 
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    caseId={caseId!}
                    onExpenseCreated={(newExpense) => setExpenses(prev => [newExpense, ...prev])}
                />
            )}
            {isModalOpen && activeTab === 'billing' && (
                <NewBillingHourModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    caseId={caseId!}
                    users={users}
                    onBillingHourCreated={(newHour) => setBillingHours(prev => [newHour, ...prev])}
                />
            )}
        </>
    );
};

export default CaseDetailPage;
