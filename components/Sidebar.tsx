
import React from 'react';
import { ViewType } from '../types';
import { HomeIcon, DocumentIcon, ClockIcon, UserIcon, ArchiveIcon, UploadIcon } from './icons';

interface SidebarProps {
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onNavigate }) => {
  const menuItems = [
    { view: 'home' as ViewType, label: 'Tableau de bord', icon: <HomeIcon className="h-5 w-5"/> },
    { view: 'all' as ViewType, label: 'Tous les contrats', icon: <DocumentIcon className="h-5 w-5"/> },
    { view: 'expiring' as ViewType, label: 'Contrats à échéance', icon: <ClockIcon className="h-5 w-5"/> },
    { view: 'trial' as ViewType, label: 'Période d’essai', icon: <UserIcon className="h-5 w-5"/> },
    { view: 'archives' as ViewType, label: 'Archives', icon: <ArchiveIcon className="h-5 w-5"/> },
    { view: 'import_export' as ViewType, label: 'Importer / Exporter', icon: <UploadIcon className="h-5 w-5"/> },
  ];

  const baseClasses = "flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-colors duration-200 text-sm font-medium";
  const activeClasses = "bg-brand-gold text-brand-blue-dark";
  const inactiveClasses = "text-slate-200 hover:bg-brand-blue-dark/50 hover:text-white";

  return (
    <aside className="w-64 bg-brand-blue text-white p-4 flex flex-col fixed h-full shadow-lg">
      <div onClick={() => onNavigate('home')} className="flex items-center space-x-3 p-2 mb-8 cursor-pointer">
        <img src="https://picsum.photos/seed/alver-spa/40/40" alt="ALVER SPA Logo" className="rounded-full border-2 border-brand-gold" />
        <div>
            <p className="text-xs text-slate-300 uppercase tracking-wider">Application Gestion des Contrats CDD</p>
            <h1 className="text-xl font-bold text-white leading-tight">
              <span className="text-brand-gold">Tewfik</span> Soft DRH
            </h1>
        </div>
      </div>
      <nav className="flex-1">
        <ul className="space-y-2">
          {menuItems.map(item => (
            <li key={item.view} onClick={() => onNavigate(item.view)} className={`${baseClasses} ${currentView === item.view ? activeClasses : inactiveClasses}`}>
              {item.icon}
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-auto text-center text-xs text-slate-400 space-y-1 py-4">
        <p className="font-semibold">Version 1.0.0</p>
        <p>&copy; {new Date().getFullYear()} Nouar Tewfik. Tous droits réservés.</p>
      </div>
    </aside>
  );
};

export default Sidebar;
