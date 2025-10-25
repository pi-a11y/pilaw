
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
    HomeIcon, UserGroupIcon, UserPlusIcon, BriefcaseIcon, PlusCircleIcon, TasksIcon, DocumentTextIcon, ReceiptIcon, BeakerIcon, CogIcon, GlobeAltIcon, ChevronDownIcon 
} from './icons';

const NavItem: React.FC<{ icon: React.ReactNode; label: string; to: string; isSub?: boolean }> = ({ icon, label, to, isSub }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center px-4 py-2.5 text-sm font-medium transition-colors duration-200 ${
        isActive
          ? 'bg-blue-100 text-blue-700 rounded-lg'
          : 'text-gray-300 hover:bg-gray-700 hover:text-white rounded-lg'
      } ${isSub ? 'pl-12' : ''}`
    }
  >
    {icon}
    <span className="ml-3">{label}</span>
  </NavLink>
);

const Sidebar: React.FC = () => {
  const [lang, setLang] = useState('Ελληνικά');

  return (
    <div className="flex flex-col w-64 bg-gray-800 text-white h-full">
      <div className="flex items-center justify-center h-20 border-b border-gray-700">
        <div className="text-center">
            <div className="font-serif text-4xl tracking-wider text-white">π<span className="text-blue-400">.</span>Law</div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        <h3 className="px-4 pt-2 pb-1 text-xs font-semibold text-gray-400 uppercase tracking-wider">Μενού</h3>
        <nav className="space-y-1">
          <NavItem to="/dashboard" icon={<HomeIcon className="w-5 h-5" />} label="Dashboard" />
          <NavItem to="/clients" icon={<UserGroupIcon className="w-5 h-5" />} label="Πελάτες" />
          <NavItem to="/new-client" icon={<UserPlusIcon className="w-5 h-5" />} label="Νέος Πελάτης" />
          <NavItem to="/cases" icon={<BriefcaseIcon className="w-5 h-5" />} label="Υποθέσεις" />
          <NavItem to="/new-case" icon={<PlusCircleIcon className="w-5 h-5" />} label="Νέα Υπόθεση" />
          <NavItem to="/tasks" icon={<TasksIcon className="w-5 h-5" />} label="Εργασίες" />
          <NavItem to="/documents" icon={<DocumentTextIcon className="w-5 h-5" />} label="Έγγραφα" />
          <NavItem to="/billing" icon={<ReceiptIcon className="w-5 h-5" />} label="Παραστατικά" />
          <NavItem to="/invoicing-space" icon={<ReceiptIcon className="w-5 h-5" />} label="Χώρος Τιμολόγησης" isSub />
          <NavItem to="/new-billing-document" icon={<DocumentTextIcon className="w-5 h-5" />} label="Νέο Παραστατικό" isSub />
          <NavItem to="/new-document-form" icon={<DocumentTextIcon className="w-5 h-5" />} label="Νέο Έγγραφο" isSub />
          <NavItem to="/validation" icon={<BeakerIcon className="w-5 h-5" />} label="Επικύρωση / Τριάζ" />
          <NavItem to="/meetings" icon={<UserGroupIcon className="w-5 h-5" />} label="Συναντήσεις (Meeting REC)" />
          <NavItem to="/forensics-lab" icon={<BeakerIcon className="w-5 h-5" />} label="Forensics Lab" />
          <NavItem to="/forensics-settings" icon={<CogIcon className="w-5 h-5" />} label="Ρυθμίσεις Forensics Lab" />
        </nav>
      </div>
      <div className="p-4 border-t border-gray-700 space-y-4">
        <div className="bg-blue-100/10 text-blue-200 p-3 rounded-lg text-center text-sm">
            <span className="font-bold">Developer mode</span> - Google login temporarily disabled.
        </div>
        <div>
            <label className="text-xs text-gray-400">Γλώσσα / Language</label>
            <div className="relative mt-1">
                <select 
                    value={lang}
                    onChange={(e) => setLang(e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
                >
                    <option>Ελληνικά</option>
                    <option>English</option>
                </select>
                <ChevronDownIcon className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
