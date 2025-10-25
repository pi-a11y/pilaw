
import React, { useState } from 'react';
import type { Task, TaskStatus } from '../types';
import TaskCard from './TaskCard';

interface KanbanColumnProps {
    status: TaskStatus;
    tasks: Task[];
    onDrop: (status: TaskStatus) => void;
    onDragStart: (taskId: string) => void;
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({ status, tasks, onDrop, onDragStart }) => {
    const [isOver, setIsOver] = useState(false);

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsOver(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsOver(false);
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsOver(false);
        onDrop(status);
    };

    const statusColors: Record<TaskStatus, string> = {
        'To Do': 'border-t-gray-400',
        'In Progress': 'border-t-blue-500',
        'In Review': 'border-t-purple-500',
        'Done': 'border-t-green-500',
    };

    return (
        <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`w-80 flex-shrink-0 bg-gray-100 rounded-xl shadow-sm transition-colors duration-300 ${isOver ? 'bg-gray-200' : ''}`}
        >
            <div className={`p-4 border-t-4 ${statusColors[status]} rounded-t-xl`}>
                <h3 className="font-semibold text-gray-700 flex items-center justify-between">
                    {status}
                    <span className="text-sm bg-gray-200 text-gray-600 rounded-full px-2 py-0.5">{tasks.length}</span>
                </h3>
            </div>
            <div className="p-2 space-y-3 overflow-y-auto h-full">
                {tasks.map(task => (
                    <TaskCard key={task.id} task={task} onDragStart={onDragStart} />
                ))}
            </div>
        </div>
    );
};

export default KanbanColumn;
