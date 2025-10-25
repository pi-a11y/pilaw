
import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { Case } from '../types';
import { ChartPieIcon } from './icons';

interface CaseChartsProps {
    cases: Case[];
}

const CaseCharts: React.FC<CaseChartsProps> = ({ cases }) => {
    const statusData = useMemo(() => {
        const counts = cases.reduce((acc, c) => {
            acc[c.status] = (acc[c.status] || 0) + 1;
            return acc;
        }, {} as Record<Case['status'], number>);
        return Object.entries(counts).map(([name, value]) => ({ name, value }));
    }, [cases]);

    const typeData = useMemo(() => {
        const counts = cases.reduce((acc, c) => {
            acc[c.caseType] = (acc[c.caseType] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        return Object.entries(counts).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
    }, [cases]);

    const STATUS_COLORS = {
        'Ανοικτή': '#3b82f6', // blue-500
        'Κλειστή': '#6b7280', // gray-500
        'Σε Έφεση': '#f59e0b', // amber-500
    };

    const TYPE_COLOR = '#8884d8';

    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-semibold text-gray-700 flex items-center">
                    <ChartPieIcon className="w-5 h-5 mr-2" />
                    Cases by Status
                </h3>
                {statusData.length > 0 ? (
                    <div style={{ width: '100%', height: 250 }}>
                        <ResponsiveContainer>
                            <PieChart>
                                <Pie data={statusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                                    {statusData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={STATUS_COLORS[entry.name as keyof typeof STATUS_COLORS]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                ) : <p className="text-center text-gray-500 py-10">No data to display</p>}
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-semibold text-gray-700">Cases by Type</h3>
                {typeData.length > 0 ? (
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart data={typeData} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                                <XAxis type="number" hide />
                                <YAxis type="category" dataKey="name" width={100} tick={{ fontSize: 12 }} />
                                <Tooltip cursor={{ fill: '#f3f4f6' }} />
                                <Bar dataKey="value" fill={TYPE_COLOR} barSize={20} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                ) : <p className="text-center text-gray-500 py-10">No data to display</p>}
            </div>
        </div>
    );
};

export default CaseCharts;
