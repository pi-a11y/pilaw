
import React, { useState } from 'react';
import type { Task, TaskStatus } from '../types';
import KanbanColumn from './KanbanColumn';

interface KanbanBoardProps {
    columns: TaskStatus[];
    tasks: Task[];
    onTaskStatusUpdate: (taskId: string, newStatus: TaskStatus) => void;
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({ columns, tasks, onTaskStatusUpdate }) => {
    const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);

    const handleDragStart = (taskId: string) => {
        setDraggedTaskId(taskId);
    };

    const handleDrop = (newStatus: TaskStatus) => {
        if (draggedTaskId) {
            onTaskStatusUpdate(draggedTaskId, newStatus);
            setDraggedTaskId(null);
        }
    };

    return (
        <div className="flex-1 flex gap-6 overflow-x-auto pb-4">
            {columns.map(status => (
                <KanbanColumn
                    key={status}
                    status={status}
                    tasks={tasks.filter(task => task.status === status)}
                    onDrop={handleDrop}
                    onDragStart={handleDragStart}
                />
            ))}
        </div>
    );
};

export default KanbanBoard;
