
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import type { ViewType, Contract, Notification, ProcessedContract } from './types';
import { ContractStatus, NotificationType } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ContractTable from './components/ContractTable';
import { DownloadIcon, UploadIcon, ClockIcon, BriefcaseIcon, UsersIcon, MaleIcon, FemaleIcon } from './components/icons';

// Mock data for initial load
const getInitialContracts = (): Contract[] => [
    { id: '1', lastName: 'Dupont', firstName: 'Jean', birthDate: '1990-01-15', gender: 'Homme', position: 'Développeur', department: 'IT', hireDate: '2023-11-01', endDate: new Date(new Date().setDate(new Date().getDate() + 8)).toISOString(), trialPeriodDays: 30 },
    { id: '2', lastName: 'Martin', firstName: 'Marie', birthDate: '1992-05-20', gender: 'Femme', position: 'Designer', department: 'Design', hireDate: new Date(new Date().setDate(new Date().getDate() - 20)).toISOString(), endDate: '2025-06-30', trialPeriodDays: 60 },
    { id: '3', lastName: 'Bernard', firstName: 'Paul', birthDate: '1988-11-30', gender: 'Homme', position: 'Chef de Projet', department: 'Management', hireDate: '2022-03-01', endDate: '2024-03-01', trialPeriodDays: 90 },
    { id: '4', lastName: 'Robert', firstName: 'Lucie', birthDate: '1995-07-10', gender: 'Femme', position: 'Commercial', department: 'Ventes', hireDate: '2024-01-10', endDate: '2026-07-10', trialPeriodDays: 90 },
    { id: '5', lastName: 'Petit', firstName: 'Sophie', birthDate: '1993-02-25', gender: 'Femme', position: 'Analyste RH', department: 'RH', hireDate: new Date(new Date().setDate(new Date().getDate() - 55)).toISOString(), endDate: '2028-02-28', trialPeriodDays: 60 },
];

const StatCard: React.FC<{ title: string; value: number; icon: React.ReactNode; color: string }> = ({ title, value, icon, color }) => (
    <div className="bg-white p-6 rounded-xl shadow-md flex items-center space-x-4 transition-transform hover:scale-105">
        <div className={`p-3 rounded-full ${color}`}>
            {icon}
        </div>
        <div>
            <p className="text-3xl font-bold text-slate-800">{value}</p>
            <p className="text-sm text-slate-500">{title}</p>
        </div>
    </div>
);

const DepartmentChart: React.FC<{ contracts: ProcessedContract[] }> = ({ contracts }) => {
    const departmentCounts = useMemo(() => {
        const counts = new Map<string, number>();
        contracts.forEach(contract => {
            if (contract.status !== ContractStatus.Terminated) { // Only count active contracts
                counts.set(contract.department, (counts.get(contract.department) || 0) + 1);
            }
        });
        return Array.from(counts.entries())
            .map(([department, count]) => ({ department, count }))
            .sort((a, b) => b.count - a.count);
    }, [contracts]);

    const maxCount = useMemo(() => {
        return Math.max(...departmentCounts.map(d => d.count), 0);
    }, [departmentCounts]);

    if (departmentCounts.length === 0) {
        return (
            <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-bold text-brand-blue mb-4">Répartition par Direction</h3>
                <p className="text-slate-500 text-center py-4">Pas de données à afficher.</p>
            </div>
        );
    }
    
    return (
        <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-xl font-bold text-brand-blue mb-6">Répartition par Direction</h3>
            <div className="space-y-4">
                {departmentCounts.map(({ department, count }) => (
                    <div key={department} className="grid grid-cols-5 items-center gap-4 text-sm">
                        <span className="font-medium text-slate-600 truncate col-span-1" title={department}>{department}</span>
                        <div className="col-span-4 flex items-center">
                            <div className="w-full bg-slate-200 rounded-full h-5 relative transition-all duration-500 ease-out">
                                <div
                                    className="bg-brand-blue h-5 rounded-full flex items-center justify-end px-2 text-white font-bold text-xs"
                                    style={{ width: `${maxCount > 0 ? (count / maxCount) * 100 : 0}%` }}
                                >
                                   
                                </div>
                            </div>
                            <span className="font-bold text-slate-800 ml-3 w-8 text-right">{count}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const HiresByYearChart: React.FC<{ contracts: ProcessedContract[] }> = ({ contracts }) => {
    const hiresByYear = useMemo(() => {
        const counts = new Map<number, number>();
        contracts.forEach(contract => {
            const year = new Date(contract.hireDate).getFullYear();
            counts.set(year, (counts.get(year) || 0) + 1);
        });
        return Array.from(counts.entries())
            .map(([year, count]) => ({ year, count }))
            .sort((a, b) => a.year - b.year);
    }, [contracts]);

    const maxCount = useMemo(() => {
        return Math.max(...hiresByYear.map(d => d.count), 0);
    }, [hiresByYear]);

    if (hiresByYear.length === 0) {
        return (
            <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-bold text-brand-blue mb-4">Évolution des recrutements</h3>
                <p className="text-slate-500 text-center py-4">Pas de données à afficher.</p>
            </div>
        );
    }

    return (
        <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-xl font-bold text-brand-blue mb-6">Évolution des recrutements par année</h3>
            <div className="space-y-4">
                {hiresByYear.map(({ year, count }) => (
                    <div key={year} className="grid grid-cols-5 items-center gap-4 text-sm">
                        <span className="font-medium text-slate-600 truncate col-span-1">{year}</span>
                        <div className="col-span-4 flex items-center">
                            <div className="w-full bg-slate-200 rounded-full h-5 relative transition-all duration-500 ease-out">
                                <div
                                    className="bg-brand-gold h-5 rounded-full"
                                    style={{ width: `${maxCount > 0 ? (count / maxCount) * 100 : 0}%` }}
                                ></div>
                            </div>
                            <span className="font-bold text-slate-800 ml-3 w-8 text-right">{count}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const WorkforceForecastChart: React.FC<{ contracts: ProcessedContract[] }> = ({ contracts }) => {
    const years = [2024, 2025, 2026, 2027, 2028];

    const workforceByYear = useMemo(() => {
        return years.map(year => {
            const yearStart = new Date(year, 0, 1);
            const yearEnd = new Date(year, 11, 31);
            
            const count = contracts.filter(contract => {
                const contractStart = new Date(contract.hireDate);
                const contractEnd = new Date(contract.endDate);
                // Check for overlap: (StartA <= EndB) and (EndA >= StartB)
                return contractStart <= yearEnd && contractEnd >= yearStart;
            }).length;

            return { year, count };
        });
    }, [contracts]);

    const maxCount = useMemo(() => {
        return Math.max(...workforceByYear.map(d => d.count), 0);
    }, [workforceByYear]);

    if (workforceByYear.every(y => y.count === 0)) {
        return (
            <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-bold text-brand-blue mb-4">Effectif prévisionnel par année</h3>
                <p className="text-slate-500 text-center py-4">Pas de données à afficher pour les années 2024-2028.</p>
            </div>
        );
    }

    return (
        <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-xl font-bold text-brand-blue mb-6">Effectif prévisionnel par année</h3>
            <div className="space-y-4">
                {workforceByYear.map(({ year, count }) => (
                    <div key={year} className="grid grid-cols-5 items-center gap-4 text-sm">
                        <span className="font-medium text-slate-600 truncate col-span-1">{year}</span>
                        <div className="col-span-4 flex items-center">
                            <div className="w-full bg-slate-200 rounded-full h-5 relative transition-all duration-500 ease-out">
                                <div
                                    className="bg-teal-500 h-5 rounded-full"
                                    style={{ width: `${maxCount > 0 ? (count / maxCount) * 100 : 0}%` }}
                                ></div>
                            </div>
                            <span className="font-bold text-slate-800 ml-3 w-8 text-right">{count}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};


const Dashboard: React.FC<{
    contracts: ProcessedContract[],
    onNavigate: (view: ViewType) => void
}> = ({ contracts, onNavigate }) => {
    const activeContracts = contracts.filter(c => c.status !== ContractStatus.Terminated);
    const totalActive = activeContracts.length;
    const expiringSoon = contracts.filter(c => c.isExpiringSoon).length;
    const onTrial = contracts.filter(c => c.status === ContractStatus.Trial).length;
    const totalMale = activeContracts.filter(c => c.gender === 'Homme').length;
    const totalFemale = activeContracts.filter(c => c.gender === 'Femme').length;

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                <StatCard title="Contrats Actifs" value={totalActive} icon={<BriefcaseIcon className="h-6 w-6 text-blue-800"/>} color="bg-blue-100" />
                <StatCard title="Hommes" value={totalMale} icon={<MaleIcon className="h-6 w-6 text-sky-800"/>} color="bg-sky-100" />
                <StatCard title="Femmes" value={totalFemale} icon={<FemaleIcon className="h-6 w-6 text-pink-800"/>} color="bg-pink-100" />
                <StatCard title="Échéance Proche" value={expiringSoon} icon={<ClockIcon className="h-6 w-6 text-red-800"/>} color="bg-red-100" />
                <StatCard title="En Période d'Essai" value={onTrial} icon={<UsersIcon className="h-6 w-6 text-yellow-800"/>} color="bg-yellow-100" />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="lg:col-span-2">
                    <DepartmentChart contracts={contracts} />
                </div>
                <HiresByYearChart contracts={contracts} />
                <WorkforceForecastChart contracts={contracts} />
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-bold text-brand-blue mb-4">Accès Rapide</h3>
                <div className="flex space-x-4">
                    <button onClick={() => onNavigate('all')} className="bg-brand-blue text-white font-bold py-3 px-6 rounded-lg shadow-md hover:bg-brand-blue-dark transition-colors">
                        Voir tous les contrats
                    </button>
                     <button onClick={() => onNavigate('import_export')} className="bg-slate-600 text-white font-bold py-3 px-6 rounded-lg shadow-md hover:bg-slate-700 transition-colors">
                        Importer / Exporter
                    </button>
                </div>
            </div>
        </div>
    );
};

const ImportExportPage: React.FC<{ onImport: (file: File) => void, onExport: () => void }> = ({ onImport, onExport }) => {
    const [file, setFile] = useState<File | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setFile(e.target.files[0]);
        }
    };
    
    const handleImportClick = () => {
        if(file) {
            onImport(file);
            setFile(null);
            const input = document.getElementById('file-upload') as HTMLInputElement;
            if(input) input.value = '';
        }
    };

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            <div className="p-8 bg-white rounded-xl shadow-md">
                <h3 className="text-xl font-semibold text-brand-blue mb-4 flex items-center"><UploadIcon className="h-6 w-6 text-brand-blue"/> <span className="ml-2">Importer depuis Excel</span></h3>
                <p className="text-slate-600 mb-6">Chargez un fichier .xlsx ou .csv contenant les nouveaux contrats. Le système évitera les doublons basés sur le nom complet et la date de recrutement.</p>
                <div className="flex items-center space-x-4">
                    <input id="file-upload" type="file" accept=".xlsx, .xls, .csv" onChange={handleFileChange} className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-slate-100 file:text-brand-blue hover:file:bg-slate-200 cursor-pointer" />
                    <button onClick={handleImportClick} disabled={!file} className="bg-brand-blue text-white font-bold py-2 px-6 rounded-lg shadow-md hover:bg-brand-blue-dark disabled:bg-slate-400 disabled:cursor-not-allowed transition-colors whitespace-nowrap">
                        Importer
                    </button>
                </div>
            </div>

            <div className="p-8 bg-white rounded-xl shadow-md">
                <h3 className="text-xl font-semibold text-brand-blue mb-4 flex items-center"><DownloadIcon className="h-6 w-6 text-green-600"/> <span className="ml-2">Exporter vers Excel</span></h3>
                <p className="text-slate-600 mb-6">Téléchargez la liste complète de tous les contrats actifs et en période d'essai sous forme de fichier Excel.</p>
                <button onClick={onExport} className="bg-green-600 text-white font-bold py-2 px-6 rounded-lg shadow-md hover:bg-green-700 transition-colors">
                    Exporter les données
                </button>
            </div>
        </div>
    );
};

const NotificationsPanel: React.FC<{notifications: Notification[], onDismiss: (id: string) => void, onClose: () => void}> = ({notifications, onDismiss, onClose}) => {
    return (
        <div className="fixed inset-0 bg-black/30 z-40" onClick={onClose}>
            <div className="absolute top-20 right-4 w-96 bg-white rounded-lg shadow-2xl z-50 overflow-hidden" onClick={e => e.stopPropagation()}>
                <h3 className="text-lg font-bold text-brand-blue p-4 border-b">Notifications</h3>
                <div className="max-h-96 overflow-y-auto">
                    {notifications.length > 0 ? (
                        [...notifications].reverse().map(n => (
                            <div key={n.id} className={`p-4 border-b ${n.read ? 'bg-slate-50' : 'bg-blue-50'}`}>
                                <p className="text-sm text-slate-800">{n.message}</p>
                                <p className="text-xs text-slate-500 mt-1">{n.contractName} &bull; {n.date.toLocaleDateString('fr-FR')}</p>
                                {!n.read && 
                                    <button onClick={() => onDismiss(n.id)} className="text-xs text-blue-600 hover:underline mt-2 font-semibold">Marquer comme lu</button>
                                }
                            </div>
                        ))
                    ) : (
                        <p className="text-sm text-slate-500 text-center py-8">Aucune notification</p>
                    )}
                </div>
            </div>
        </div>
    );
};

const AddContractModal: React.FC<{isOpen: boolean, onClose: () => void, onSave: (contract: Omit<Contract, 'id'>) => void}> = ({isOpen, onClose, onSave}) => {
    if(!isOpen) return null;

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const newContract = {
            lastName: formData.get('lastName') as string,
            firstName: formData.get('firstName') as string,
            birthDate: new Date(formData.get('birthDate') as string).toISOString(),
            gender: formData.get('gender') as 'Homme' | 'Femme',
            position: formData.get('position') as string,
            department: formData.get('department') as string,
            hireDate: new Date(formData.get('hireDate') as string).toISOString(),
            endDate: new Date(formData.get('endDate') as string).toISOString(),
            trialPeriodDays: parseInt(formData.get('trialPeriodDays') as string, 10),
        };
        onSave(newContract);
        onClose();
    };
    
    const inputClasses = "w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-brand-blue";
    const labelClasses = "block text-sm font-medium text-slate-700 mb-1";

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center" onClick={onClose}>
            <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-2xl" onClick={e => e.stopPropagation()}>
                <h2 className="text-2xl font-bold text-brand-blue mb-6">Ajouter un nouveau contrat</h2>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="lastName" className={labelClasses}>Nom</label>
                        <input type="text" id="lastName" name="lastName" className={inputClasses} required />
                    </div>
                    <div>
                        <label htmlFor="firstName" className={labelClasses}>Prénom</label>
                        <input type="text" id="firstName" name="firstName" className={inputClasses} required />
                    </div>
                     <div>
                        <label htmlFor="birthDate" className={labelClasses}>Date de naissance</label>
                        <input type="date" id="birthDate" name="birthDate" className={inputClasses} required />
                    </div>
                    <div>
                        <label htmlFor="gender" className={labelClasses}>Sexe</label>
                        <select id="gender" name="gender" className={inputClasses} required>
                            <option value="Homme">Homme</option>
                            <option value="Femme">Femme</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="position" className={labelClasses}>Poste</label>
                        <input type="text" id="position" name="position" className={inputClasses} required />
                    </div>
                    <div>
                        <label htmlFor="department" className={labelClasses}>Direction</label>
                        <input type="text" id="department" name="department" className={inputClasses} required />
                    </div>
                    <div>
                        <label htmlFor="trialPeriodDays" className={labelClasses}>Période d'essai (jours)</label>
                        <input type="number" id="trialPeriodDays" name="trialPeriodDays" className={inputClasses} required />
                    </div>
                     <div>
                        <label htmlFor="hireDate" className={labelClasses}>Date de recrutement</label>
                        <input type="date" id="hireDate" name="hireDate" className={inputClasses} required />
                    </div>
                    <div>
                        <label htmlFor="endDate" className={labelClasses}>Date de fin de contrat</label>
                        <input type="date" id="endDate" name="endDate" className={inputClasses} required />
                    </div>
                    <div className="md:col-span-2 flex justify-end space-x-4 mt-4">
                        <button type="button" onClick={onClose} className="bg-slate-200 text-slate-800 font-bold py-2 px-6 rounded-lg hover:bg-slate-300 transition-colors">Annuler</button>
                        <button type="submit" className="bg-brand-blue text-white font-bold py-2 px-6 rounded-lg shadow-md hover:bg-brand-blue-dark transition-colors">Enregistrer</button>
                    </div>
                </form>
            </div>
        </div>
    );
}


export default function App() {
    const [view, setView] = useState<ViewType>('home');
    const [contracts, setContracts] = useState<Contract[]>(() => {
        const saved = localStorage.getItem('contracts');
        return saved ? JSON.parse(saved) : getInitialContracts();
    });
    const [archives, setArchives] = useState<Contract[]>(() => {
        const saved = localStorage.getItem('archives');
        return saved ? JSON.parse(saved) : [];
    });
    const [notifications, setNotifications] = useState<Notification[]>(() => {
        const saved = localStorage.getItem('notifications');
        return saved ? JSON.parse(saved).map((n: any) => ({...n, date: new Date(n.date)})) : [];
    });
    const [filterDepartment, setFilterDepartment] = useState<string>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [showNotifications, setShowNotifications] = useState(false);
    const [isAddModalOpen, setAddModalOpen] = useState(false);

    const { processedContracts, departments } = useMemo(() => {
        const depts = new Set<string>();
        const processed = contracts.map(c => {
            depts.add(c.department);
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            const endDate = new Date(c.endDate);
            const hireDate = new Date(c.hireDate);
            const trialEndDate = new Date(hireDate.getTime());
            trialEndDate.setDate(trialEndDate.getDate() + c.trialPeriodDays);

            const daysRemaining = Math.ceil((endDate.getTime() - today.getTime()) / (1000 * 3600 * 24));
            const daysUntilTrialEnd = Math.ceil((trialEndDate.getTime() - today.getTime()) / (1000 * 3600 * 24));
            
            let status: ContractStatus;
            if (today > endDate) {
                status = ContractStatus.Terminated;
            } else if (today <= trialEndDate) {
                status = ContractStatus.Trial;
            } else {
                status = ContractStatus.Active;
            }

            const isExpiringSoon = daysRemaining <= 10 && daysRemaining >= 0;
            const isTrialEndingSoon = daysUntilTrialEnd <= 10 && daysUntilTrialEnd >= 0 && status === ContractStatus.Trial;

            return { ...c, status, daysRemaining, trialEndDate, isExpiringSoon, isTrialEndingSoon };
        });
        return { processedContracts: processed, departments: Array.from(depts).sort() };
    }, [contracts]);
    
    const processAndStoreData = useCallback(() => {
        const toArchiveIds: string[] = [];
        const newNotifications: Notification[] = [];

        processedContracts.forEach(pc => {
            if (pc.status === ContractStatus.Terminated && !archives.some(a => a.id === pc.id)) {
                toArchiveIds.push(pc.id);
            }
            const fullName = `${pc.firstName} ${pc.lastName}`;
            if (pc.isExpiringSoon) {
                const notifExists = notifications.some(n => n.contractId === pc.id && n.type === NotificationType.ContractExpiry);
                if (!notifExists) {
                    newNotifications.push({
                        id: crypto.randomUUID(),
                        type: NotificationType.ContractExpiry,
                        message: `⚠️ Le contrat de ${fullName} arrive à échéance dans moins de 10 jours.`,
                        contractId: pc.id,
                        contractName: fullName,
                        date: new Date(),
                        read: false,
                    });
                }
            }
            if (pc.isTrialEndingSoon) {
                const notifExists = notifications.some(n => n.contractId === pc.id && n.type === NotificationType.TrialPeriodEnd);
                 if (!notifExists) {
                    newNotifications.push({
                        id: crypto.randomUUID(),
                        type: NotificationType.TrialPeriodEnd,
                        message: `📋 La période d’essai de ${fullName} se termine bientôt.`,
                        contractId: pc.id,
                        contractName: fullName,
                        date: new Date(),
                        read: false,
                    });
                }
            }
        });

        if (toArchiveIds.length > 0) {
            const contractsToArchive = contracts.filter(c => toArchiveIds.includes(c.id));
            setArchives(prev => [...prev, ...contractsToArchive]);
            setContracts(prev => prev.filter(c => !toArchiveIds.includes(c.id)));
        }
        
        if (newNotifications.length > 0) {
            setNotifications(prev => [...prev, ...newNotifications]);
        }

    }, [processedContracts, contracts, notifications, archives]);

    useEffect(() => {
        const timer = setTimeout(processAndStoreData, 200);
        return () => clearTimeout(timer);
    }, [processAndStoreData]);

    useEffect(() => {
        localStorage.setItem('contracts', JSON.stringify(contracts));
        localStorage.setItem('archives', JSON.stringify(archives));
        localStorage.setItem('notifications', JSON.stringify(notifications));
    }, [contracts, archives, notifications]);

    const handleImport = (file: File) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            if (!e.target?.result) return;
            const data = new Uint8Array(e.target.result as ArrayBuffer);
            // @ts-ignore
            const workbook = XLSX.read(data, { type: 'array', cellDates: true });
            const sheetName = workbook.SheetNames[0];
            // @ts-ignore
            const worksheet = workbook.Sheets[sheetName];
            // @ts-ignore
            const json: any[] = XLSX.utils.sheet_to_json(worksheet);

            const newContracts: Contract[] = json.map(row => ({
                id: crypto.randomUUID(),
                lastName: row['Nom'] || '',
                firstName: row['Prénom'] || '',
                birthDate: new Date(row['Date de naissance']).toISOString(),
                // FIX: Add type assertion to ensure 'gender' has the correct type.
                gender: row['Sexe'] === 'Femme' ? 'Femme' : ('Homme' as 'Homme' | 'Femme'),
                position: row['Poste'] || '',
                department: row['Direction'] || '',
                hireDate: new Date(row['Date de recrutement']).toISOString(),
                endDate: new Date(row['Date de fin de contrat réelle']).toISOString(),
                trialPeriodDays: parseInt(row['Période d’essai (en jours)']) || 0,
            })).filter(c => c.lastName && c.hireDate);
            
            const uniqueNewContracts = newContracts.filter(nc => 
                !contracts.some(ec => ec.lastName === nc.lastName && ec.firstName === nc.firstName && ec.hireDate === nc.hireDate)
            );

            setContracts(prev => [...prev, ...uniqueNewContracts]);
            alert(`${uniqueNewContracts.length} nouveaux contrats importés avec succès. ${newContracts.length - uniqueNewContracts.length} doublons ignorés.`);
        };
        reader.readAsArrayBuffer(file);
    };

    const handleExport = () => {
        // @ts-ignore
        const ws = XLSX.utils.json_to_sheet(processedContracts.map(c => ({
            'Nom': c.lastName,
            'Prénom': c.firstName,
            'Date de naissance': new Date(c.birthDate),
            'Sexe': c.gender,
            'Poste': c.position,
            'Direction': c.department,
            'Date de recrutement': new Date(c.hireDate),
            'Date de fin de contrat réelle': new Date(c.endDate),
            'Période d’essai (en jours)': c.trialPeriodDays,
            'Statut du contrat': c.status,
            'Jours restants avant fin de contrat': c.daysRemaining
        })), { cellDates: true });
        // @ts-ignore
        const wb = XLSX.utils.book_new();
        // @ts-ignore
        XLSX.utils.book_append_sheet(wb, ws, "Contrats");
        // @ts-ignore
        XLSX.writeFile(wb, "Tewfik_Soft_DRH_Export.xlsx");
    };

    const handleMarkNotificationAsRead = (id: string) => {
        setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
    };

    const handleArchiveContract = (id: string) => {
        const contractToArchive = contracts.find(c => c.id === id);
        if (contractToArchive) {
            setContracts(prev => prev.filter(c => c.id !== id));
            setArchives(prev => [...prev, contractToArchive]);
        }
    };
    
    const handleDeleteContract = (id: string) => {
        setContracts(prev => prev.filter(c => c.id !== id));
    };
    
    const handleDeleteFromArchive = (id: string) => {
        setArchives(prev => prev.filter(c => c.id !== id));
    };
    
    const handleAddContract = (newContract: Omit<Contract, 'id'>) => {
        setContracts(prev => [...prev, { ...newContract, id: crypto.randomUUID() }]);
    };

    const filteredContracts = useMemo(() => {
        let contractsToFilter = processedContracts;
        if (filterDepartment !== 'all') {
            contractsToFilter = contractsToFilter.filter(c => c.department === filterDepartment);
        }
        if (searchQuery) {
            const lowerCaseQuery = searchQuery.toLowerCase();
            contractsToFilter = contractsToFilter.filter(c => 
                c.firstName.toLowerCase().includes(lowerCaseQuery) ||
                c.lastName.toLowerCase().includes(lowerCaseQuery) ||
                c.position.toLowerCase().includes(lowerCaseQuery) ||
                c.department.toLowerCase().includes(lowerCaseQuery)
            );
        }
        return contractsToFilter;
    }, [processedContracts, filterDepartment, searchQuery]);
    
    const expiringContracts = filteredContracts.filter(c => c.isExpiringSoon);
    const trialContracts = filteredContracts.filter(c => c.status === ContractStatus.Trial);

    const renderView = () => {
        const titleMap: Record<ViewType, string> = {
            home: 'Tableau de bord',
            all: 'Tous les contrats',
            expiring: 'Contrats à échéance (< 10 jours)',
            trial: 'Contrats en période d’essai',
            archives: 'Archives des contrats',
            import_export: 'Importer / Exporter des données'
        };
        
        const contractViews: ViewType[] = ['all', 'expiring', 'trial'];
        const currentTitle = titleMap[view] || 'Tableau de bord';
        
        const tableProps = {
            onArchive: handleArchiveContract,
            onDelete: handleDeleteContract,
            onEdit: (contract: ProcessedContract) => alert(`Édition du contrat: ${contract.firstName} ${contract.lastName}`)
        };

        const PageContent = () => {
             if (view === 'home') return <Dashboard contracts={processedContracts} onNavigate={setView} />;
             if (view === 'import_export') return <ImportExportPage onImport={handleImport} onExport={handleExport} />;
             if (view === 'archives') return <ContractTable contracts={archives as ProcessedContract[]} isArchive={true} onDelete={handleDeleteFromArchive} />;

             if (contractViews.includes(view)) {
                 return (
                     <div className="space-y-6">
                         <div className="p-4 bg-white rounded-lg shadow-md flex items-center space-x-4">
                            <label htmlFor="department-filter" className="font-semibold text-slate-700">Filtrer par direction:</label>
                            <select id="department-filter" value={filterDepartment} onChange={e => setFilterDepartment(e.target.value)} className="p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-brand-blue">
                                <option value="all">Toutes les directions</option>
                                {departments.map(d => <option key={d} value={d}>{d}</option>)}
                            </select>
                         </div>
                         {view === 'all' && <ContractTable contracts={filteredContracts} {...tableProps} />}
                         {view === 'expiring' && <ContractTable contracts={expiringContracts} {...tableProps} />}
                         {view === 'trial' && <ContractTable contracts={trialContracts} {...tableProps} />}
                     </div>
                 );
            }
            return <Dashboard contracts={processedContracts} onNavigate={setView} />;
        };

        return (
            <div>
                <h2 className="text-3xl font-bold text-slate-800 mb-6">{currentTitle}</h2>
                <PageContent />
            </div>
        )
    };

    return (
        <div className="flex h-screen bg-slate-100">
            <Sidebar currentView={view} onNavigate={setView} />
            <main className="flex-1 ml-64 flex flex-col">
                <Header 
                    notifications={notifications} 
                    onNotificationClick={() => setShowNotifications(s => !s)}
                    onSearchChange={setSearchQuery}
                    onAddNew={() => setAddModalOpen(true)}
                />
                <div className="p-8 overflow-y-auto flex-1">
                    {renderView()}
                </div>
            </main>
            {showNotifications && <NotificationsPanel notifications={notifications} onDismiss={handleMarkNotificationAsRead} onClose={() => setShowNotifications(false)} />}
            <AddContractModal isOpen={isAddModalOpen} onClose={() => setAddModalOpen(false)} onSave={handleAddContract} />
        </div>
    );
}
