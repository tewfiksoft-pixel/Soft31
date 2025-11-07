
import React from 'react';
import { BellIcon, SearchIcon, PlusIcon } from './icons';
import { Notification } from '../types';

interface HeaderProps {
    notifications: Notification[];
    onNotificationClick: () => void;
    onSearchChange: (query: string) => void;
    onAddNew: () => void;
}

const NotificationBell: React.FC<{ notifications: Notification[]; onClick: () => void }> = ({ notifications, onClick }) => {
    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <button onClick={onClick} className="relative p-2 rounded-full text-slate-500 hover:bg-slate-200 hover:text-slate-800 transition-colors">
            <BellIcon className="h-6 w-6" />
            {unreadCount > 0 && (
                <span className="absolute top-0 right-0 block h-5 w-5 text-xs font-medium rounded-full bg-red-500 text-white flex items-center justify-center">
                    {unreadCount}
                </span>
            )}
        </button>
    );
};

const Header: React.FC<HeaderProps> = ({ notifications, onNotificationClick, onSearchChange, onAddNew }) => {
    return (
        <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200 p-4 flex justify-between items-center sticky top-0 z-30">
            <div className="relative flex-1 max-w-md">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <SearchIcon className="h-5 w-5 text-slate-400" />
                </div>
                <input
                    type="search"
                    placeholder="Rechercher un contrat..."
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-brand-blue transition"
                />
            </div>
            <div className="flex items-center space-x-4">
                <button onClick={onAddNew} className="flex items-center space-x-2 bg-brand-blue text-white font-bold py-2 px-4 rounded-lg shadow-md hover:bg-brand-blue-dark transition-colors">
                    <PlusIcon className="h-5 w-5" />
                    <span>Ajouter Contrat</span>
                </button>
                <NotificationBell notifications={notifications} onClick={onNotificationClick} />
                <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center cursor-pointer">
                    <img src="https://i.pravatar.cc/40?u=admin" alt="Admin" className="rounded-full" />
                </div>
            </div>
        </header>
    );
};

export default Header;