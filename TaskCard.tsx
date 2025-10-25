
import React from 'react';
import type { Task, TaskPriority } from '../types';
import { BriefcaseIcon } from './icons';

interface TaskCardProps {
    task: Task;
    onDragStart: (taskId: string) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onDragStart }) => {
    const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
        e.dataTransfer.setData('taskId', task.id);
        onDragStart(task.id);
    };

    const priority = task.priority || 'None';

    const priorityColors: Record<TaskPriority, string> = {
        'Low': 'bg-green-100 text-green-800',
        'Medium': 'bg-yellow-100 text-yellow-800',
        'High': 'bg-red-100 text-red-800',
        'None': 'bg-gray-100 text-gray-800',
    };

    const isOverdue = task.due_date && new Date(task.due_date) < new Date() && task.status !== 'Ολοκληρωμένη';

    return (
        <div
            draggable
            onDragStart={handleDragStart}
            className="bg-white p-4 rounded-lg shadow-md border border-gray-200 cursor-grab active:cursor-grabbing"
        >
            <div className="flex justify-between items-start">
                <p className="font-semibold text-gray-800 text-base leading-snug">{task.description || 'Untitled Task'}</p>
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${priorityColors[priority]}`}>
                    {priority}
                </span>
            </div>
            <div className="flex items-center text-xs text-gray-500 mt-3">
                <BriefcaseIcon className="w-4 h-4 mr-1.5" />
                <span>{task.case_title || 'No Case Assigned'}</span>
            </div>
            <div className="flex items-center justify-between mt-4">
                <div className={`text-xs font-medium px-2 py-1 rounded ${isOverdue ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'}`}>
                    {task.due_date ? `Due: ${new Date(task.due_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}` : 'No Due Date'}
                </div>
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm" title={task.assignee_name || 'Unassigned'}>
                    {task.assignee_avatar || '?'}
                </div>
            </div>
        </div>
    );
};

export default TaskCard;
