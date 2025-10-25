
import React from 'react';
import { Link } from 'react-router-dom';
import type { Activity } from '../types';
import { TasksIcon, DocumentTextIcon, UserPlusIcon } from './icons';

interface ActivityFeedWidgetProps {
    activities: Activity[];
}

const ActivityFeedWidget: React.FC<ActivityFeedWidgetProps> = ({ activities }) => {
    const iconMap: Record<Activity['type'], React.ReactNode> = {
        TASK_COMPLETED: <TasksIcon className="w-5 h-5 text-green-500" />,
        DOCUMENT_UPLOADED: <DocumentTextIcon className="w-5 h-5 text-blue-500" />,
        NEW_CLIENT: <UserPlusIcon className="w-5 h-5 text-purple-500" />,
    };

    const timeSince = (date: number) => {
        const seconds = Math.floor((new Date().getTime() - date) / 1000);
        let interval = seconds / 31536000;
        if (interval > 1) return Math.floor(interval) + " years ago";
        interval = seconds / 2592000;
        if (interval > 1) return Math.floor(interval) + " months ago";
        interval = seconds / 86400;
        if (interval > 1) return Math.floor(interval) + " days ago";
        interval = seconds / 3600;
        if (interval > 1) return Math.floor(interval) + " hours ago";
        interval = seconds / 60;
        if (interval > 1) return Math.floor(interval) + " minutes ago";
        return Math.floor(seconds) + " seconds ago";
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm h-full">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h2>
            <ul className="space-y-4">
                {activities.map(activity => (
                    <li key={activity.id} className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                            {iconMap[activity.type]}
                        </div>
                        <div className="flex-1">
                            <p className="text-sm text-gray-700">
                                <span className="font-semibold">{activity.author}</span> {activity.description.split(':')[0].toLowerCase()}: <Link to={activity.link} className="text-blue-600 hover:underline">{activity.description.split(':')[1]}</Link>
                            </p>
                            <p className="text-xs text-gray-500 mt-0.5">{timeSince(activity.timestamp)}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ActivityFeedWidget;
