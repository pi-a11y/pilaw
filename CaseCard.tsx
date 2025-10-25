
import React from 'react';
import type { Case } from '../types';
import { BriefcaseIcon, UserGroupIcon, CalendarIcon } from './icons';

interface CaseCardProps {
    caseData: Case;
    onCardClick: (caseData: Case) => void;
}

const CaseCard: React.FC<CaseCardProps> = ({ caseData, onCardClick }) => {
    const statusColors: Record<Case['status'], string> = {
        'Ανοικτή': 'bg-blue-100 text-blue-800',
        'Κλειστή': 'bg-gray-100 text-gray-800',
        'Σε Έφεση': 'bg-yellow-100 text-yellow-800',
    };

    return (
        <div 
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 flex flex-col justify-between hover:shadow-md hover:border-blue-300 transition-all cursor-pointer"
            onClick={() => onCardClick(caseData)}
        >
            <div>
                <div className="flex justify-between items-start">
                    <p className="text-sm font-semibold text-gray-500">{caseData.id}</p>
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${statusColors[caseData.status]}`}>
                        {caseData.status}
                    </span>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mt-2 truncate">{caseData.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{caseData.caseType}</p>
            </div>
            <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-center text-gray-600">
                    <UserGroupIcon className="w-4 h-4 mr-2 flex-shrink-0" />
                    <span>{caseData.clientName}</span>
                </div>
                <div className="flex items-center text-gray-600">
                    <BriefcaseIcon className="w-4 h-4 mr-2 flex-shrink-0" />
                    <span>{caseData.lawyer}</span>
                </div>
                <div className="flex items-center text-gray-600">
                    <CalendarIcon className="w-4 h-4 mr-2 flex-shrink-0" />
                    <span>Start: {caseData.startDate}</span>
                </div>
            </div>
            <div className="border-t border-gray-200 mt-4 pt-3 text-right">
                <p className="text-lg font-bold text-gray-800">€{(caseData.amount || 0).toLocaleString('el-GR')}</p>
            </div>
        </div>
    );
};

export default CaseCard;
