
import React from 'react';
import { Link } from 'react-router-dom';
import type { Task } from '../types';
import { BriefcaseIcon, CalendarIcon } from './icons';

interface MyTasksWidgetProps {
    tasks: Task[];
}

const MyTasksWidget: React.FC<MyTasksWidgetProps> = ({ tasks }) => {
    const sortedTasks = [...tasks].sort((a, b) => {
        if (!a.due_date) return 1;
        if (!b.due_date) return -1;
        return new Date(a.due_date).getTime() - new Date(b.due_date).getTime();
    });

    const isOverdue = (dueDate: string | undefined) => dueDate && new Date(dueDate) < new Date();

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm h-full">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800">My Tasks</h2>
                <Link to="/tasks" className="text-sm font-medium text-blue-600 hover:underline">
                    View All
                </Link>
            </div>
            <div className="space-y-4">
                {sortedTasks.length > 0 ? (
                    sortedTasks.slice(0, 5).map(task => (
                        <div key={task.id} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                            <div className="flex justify-between items-start">
                                <p className="font-semibold text-gray-800">{task.description || 'Untitled Task'}</p>
                                <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                                    task.priority === 'High' ? 'bg-red-100 text-red-800' : 
                                    task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' : 
                                    task.priority === 'Low' ? 'bg-green-100 text-green-800' :
                                    'bg-gray-100 text-gray-800'
                                }`}>
                                    {task.priority || 'None'}
                                </span>
                            </div>
                            <div className="flex items-center text-xs text-gray-500 mt-2 space-x-4">
                                <div className="flex items-center">
                                    <BriefcaseIcon className="w-4 h-4 mr-1.5" />
                                    <span>{task.case_title || 'No Case'}</span>
                                </div>
                                <div className={`flex items-center ${isOverdue(task.due_date) ? 'text-red-600' : ''}`}>
                                    <CalendarIcon className="w-4 h-4 mr-1.5" />
                                    <span>{task.due_date ? new Date(task.due_date).toLocaleDateString('en-GB') : 'No Date'}</span>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-gray-500 text-center py-8">No active tasks assigned to you. Great job!</p>
                )}
            </div>
        </div>
    );
};

export default MyTasksWidget;
