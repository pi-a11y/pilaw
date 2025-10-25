
import React, { useState, useEffect } from 'react';
import type { Stat, Task, Activity } from '../types';
import * as apiService from '../services/apiService';
import StatCard from '../components/StatCard';
import MyTasksWidget from '../components/MyTasksWidget';
import ActivityFeedWidget from '../components/ActivityFeedWidget';
import { FolderIcon, TasksIcon } from '../components/icons';

const iconMap: { [key: string]: React.ReactNode } = {
    FolderIcon: <FolderIcon />,
    TasksIcon: <TasksIcon />,
};

const DashboardPage: React.FC = () => {
    const [stats, setStats] = useState<Stat[]>([]);
    const [tasks, setTasks] = useState<Task[]>([]);
    const [activities, setActivities] = useState<Activity[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setIsLoading(true);
                const [fetchedStats, fetchedTasks, fetchedActivities] = await Promise.all([
                    apiService.getStats(),
                    apiService.getTasks(),
                    apiService.getActivity(),
                ]);
                
                setStats(fetchedStats.map(s => ({...s, icon: iconMap[s.icon as string] || <FolderIcon />})));
                setTasks(fetchedTasks);
                setActivities(fetchedActivities);
                setError(null);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to fetch dashboard data');
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, []);

    if (isLoading) {
        return <div className="flex justify-center items-center h-full"><div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500"></div></div>;
    }

    if (error) {
        return <div className="text-center text-red-500 bg-red-100 p-4 rounded-lg">{error}</div>;
    }

    // Assuming current user is 'user1' for mock purposes
    const myTasks = tasks.filter(t => t.assigneeId === 'user1' && t.status !== 'Done');

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                {stats.map((stat, index) => (
                    <StatCard key={index} stat={stat} />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <MyTasksWidget tasks={myTasks} />
                </div>
                <div>
                    <ActivityFeedWidget activities={activities} />
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
