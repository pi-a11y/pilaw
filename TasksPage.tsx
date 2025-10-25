
import React, { useState, useEffect, useMemo } from 'react';
import type { Task, Case, User, TaskStatus } from '../types';
import * as apiService from '../services/apiService';
import { PlusCircleIcon, ViewBoardsIcon, ViewGridIcon } from '../components/icons';
import KanbanBoard from '../components/KanbanBoard';
import NewTaskModal from '../components/NewTaskModal';
import DataGrid, { ColumnDef } from '../components/DataGrid';

const taskStatuses: TaskStatus[] = ['Νέα', 'Σε εξέλιξη', 'Ολοκληρωμένη'];
type ViewMode = 'board' | 'grid';

const getDaysOpen = (creationDate: string | undefined) => {
    if (!creationDate) return '—';
    const now = Date.now();
    const diff = now - new Date(creationDate).getTime();
    return Math.floor(diff / (1000 * 60 * 60 * 24));
};

const taskColumns: ColumnDef<Task>[] = [
    { key: 'description', label: 'Περιγραφή Εργασίας', sortable: true, cellClassName: 'font-medium text-gray-900' },
    { key: 'assignee_name', label: 'Ανάθεση σε', sortable: true },
    { key: 'status', label: 'Κατάσταση', sortable: true },
    { key: 'created_at', label: 'Δημιουργία', sortable: true, render: (item) => item.created_at ? new Date(item.created_at).toLocaleDateString('el-GR') : '—' },
    { key: 'due_date', label: 'Προθεσμία', sortable: true, render: (item) => item.due_date ? new Date(item.due_date).toLocaleDateString('el-GR') : '—' },
    { key: 'daysOpen', label: 'Ημέρες Ανοικτή', sortable: true, render: (item) => getDaysOpen(item.created_at) },
    { key: 'priority', label: 'Προτεραιότητα', sortable: true },
    { key: 'client_name', label: 'Πελάτης', sortable: true },
    { key: 'case_title', label: 'Υπόθεση', sortable: true },
];

const TasksPage: React.FC = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [cases, setCases] = useState<Case[]>([]);
    const [users, setUsers] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [viewMode, setViewMode] = useState<ViewMode>('grid');

    useEffect(() => {
        const fetchData = async () => {
            try {
                setIsLoading(true);
                const [fetchedTasks, fetchedCases, fetchedUsers] = await Promise.all([
                    apiService.getTasks(),
                    apiService.getCases(),
                    apiService.getUsers(),
                ]);
                setTasks(fetchedTasks);
                setCases(fetchedCases);
                setUsers(fetchedUsers);
                setError(null);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to fetch data');
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, []);

    const enrichedTasks = useMemo(() => {
        const usersById = new Map(users.map(u => [u.id, u]));
        const casesById = new Map(cases.map(c => [c.id, c]));

        return tasks.map(task => {
            const assignee = usersById.get(String(task.assigned_to));
            const caseInfo = casesById.get(String(task.case_id));
            return {
                ...task,
                assignee_name: assignee?.name || 'Unknown User',
                assignee_avatar: assignee?.avatar || '?',
                case_title: caseInfo?.title || 'Unknown Case',
                client_name: caseInfo?.client_name || 'Unknown Client',
            };
        });
    }, [tasks, cases, users]);

    const handleTaskCreated = (newTask: Task) => {
        setTasks(prevTasks => [...prevTasks, newTask]);
        setIsModalOpen(false);
    };

    const handleTaskStatusUpdate = (taskId: string, newStatus: TaskStatus) => {
        const originalTasks = tasks;
        setTasks(prevTasks =>
            prevTasks.map(task =>
                task.id === taskId ? { ...task, status: newStatus } : task
            )
        );

        apiService.updateTaskStatus(taskId, newStatus).catch(err => {
            console.error("Failed to update task status:", err);
            setTasks(originalTasks);
            setError("Failed to update task. Please try again.");
        });
    };

    const ViewToggle: React.FC = () => (
        <div className="flex items-center gap-2">
            <button
                onClick={() => setViewMode('board')}
                className={`p-2 rounded-md transition-colors ${viewMode === 'board' ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:bg-gray-100'}`}
                aria-label="Board View"
            >
                <ViewBoardsIcon className="w-5 h-5" />
            </button>
            <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:bg-gray-100'}`}
                aria-label="Grid View"
            >
                <ViewGridIcon className="w-5 h-5" />
            </button>
        </div>
    );

    return (
        <>
            <div className="flex flex-col h-full">
                <div className="flex justify-between items-center mb-6 px-1">
                    <div className="flex items-center gap-4">
                        <h1 className="text-3xl font-bold text-gray-800">Εργασίες (Tasks)</h1>
                        <ViewToggle />
                    </div>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
                    >
                        <PlusCircleIcon className="w-5 h-5 mr-2" />
                        New Task
                    </button>
                </div>
                
                {isLoading && <div className="flex justify-center items-center flex-1"><div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500"></div></div>}
                {error && <div className="text-center text-red-500 bg-red-100 p-4 rounded-lg">{error}</div>}
                
                {!isLoading && !error && (
                    viewMode === 'board' ? (
                        <KanbanBoard
                            columns={taskStatuses}
                            tasks={enrichedTasks}
                            onTaskStatusUpdate={handleTaskStatusUpdate}
                        />
                    ) : (
                        <DataGrid<Task> data={enrichedTasks} columns={taskColumns} />
                    )
                )}
            </div>
            {isModalOpen && (
                <NewTaskModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onTaskCreated={handleTaskCreated}
                    cases={cases}
                    users={users}
                />
            )}
        </>
    );
};

export default TasksPage;
