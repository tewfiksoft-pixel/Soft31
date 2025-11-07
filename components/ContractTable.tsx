
import React from 'react';
import { ProcessedContract, ContractStatus } from '../types';
import { TrashIcon, ArchiveBoxIcon, EditIcon } from './icons';

interface ContractTableProps {
  contracts: ProcessedContract[];
  isArchive?: boolean;
  onArchive?: (id: string) => void;
  onDelete?: (id: string) => void;
  onEdit?: (contract: ProcessedContract) => void;
}

const StatusIndicator: React.FC<{ status: ContractStatus, isExpiringSoon: boolean, isTrialEndingSoon: boolean }> = ({ status, isExpiringSoon, isTrialEndingSoon }) => {
  let bgColor = 'bg-slate-100';
  let textColor = 'text-slate-800';
  let dotColor = 'bg-slate-500';
  let text = status;

  if (isExpiringSoon) {
      bgColor = 'bg-red-100';
      textColor = 'text-red-800';
      dotColor = 'bg-red-500';
      text = 'Échéance proche';
  } else if (isTrialEndingSoon) {
      bgColor = 'bg-yellow-100';
      textColor = 'text-yellow-800';
      dotColor = 'bg-yellow-500';
      text = 'Fin d\'essai proche';
  } else {
    switch (status) {
      case ContractStatus.Active:
        bgColor = 'bg-green-100';
        textColor = 'text-green-800';
        dotColor = 'bg-green-500';
        break;
      case ContractStatus.Trial:
        bgColor = 'bg-blue-100';
        textColor = 'text-blue-800';
        dotColor = 'bg-blue-500';
        break;
      case ContractStatus.Terminated:
        bgColor = 'bg-slate-200';
        textColor = 'text-slate-600';
        dotColor = 'bg-slate-400';
        break;
    }
  }

  return (
    <span className={`px-3 py-1 text-xs font-medium rounded-full inline-flex items-center gap-2 ${bgColor} ${textColor}`}>
      <span className={`h-2 w-2 rounded-full ${dotColor}`}></span>
      {text}
    </span>
  );
};

const ContractTable: React.FC<ContractTableProps> = ({ contracts, isArchive = false, onArchive, onDelete, onEdit }) => {

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        {contracts.length > 0 ? (
          <table className="w-full min-w-max text-left">
            <thead className="bg-slate-50 text-slate-600 uppercase text-xs tracking-wider">
              <tr>
                <th className="py-3 px-4 font-semibold">Nom</th>
                <th className="py-3 px-4 font-semibold">Poste</th>
                <th className="py-3 px-4 font-semibold">Direction</th>
                <th className="py-3 px-4 font-semibold">Date Recrutement</th>
                <th className="py-3 px-4 font-semibold">Date Fin Contrat</th>
                {!isArchive && <th className="py-3 px-4 font-semibold text-center">Jours Restants</th>}
                <th className="py-3 px-4 font-semibold">Statut</th>
                <th className="py-3 px-4 font-semibold text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="text-slate-700 text-sm">
              {contracts.map((contract) => (
                <tr key={contract.id} className="border-b border-slate-200 hover:bg-slate-50">
                  <td className="py-3 px-4 font-medium text-slate-900">{`${contract.lastName} ${contract.firstName}`}</td>
                  <td className="py-3 px-4">{contract.position}</td>
                  <td className="py-3 px-4">{contract.department}</td>
                  <td className="py-3 px-4">{formatDate(contract.hireDate)}</td>
                  <td className="py-3 px-4">{formatDate(contract.endDate)}</td>
                  {!isArchive && <td className={`py-3 px-4 text-center font-bold text-lg ${contract.daysRemaining <= 10 ? 'text-red-600' : 'text-slate-700'}`}>{contract.daysRemaining}</td>}
                  <td className="py-3 px-4">
                    <StatusIndicator status={contract.status} isExpiringSoon={!isArchive && contract.isExpiringSoon} isTrialEndingSoon={!isArchive && contract.isTrialEndingSoon} />
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-center space-x-1">
                        {!isArchive && onEdit && (
                             <button onClick={() => onEdit(contract)} className="p-2 text-slate-500 hover:text-brand-blue rounded-full hover:bg-slate-100 transition-colors" title="Modifier">
                                <EditIcon />
                            </button>
                        )}
                        {!isArchive && onArchive && (
                            <button onClick={() => { if(window.confirm(`Voulez-vous vraiment archiver le contrat de ${contract.firstName} ${contract.lastName}?`)) onArchive(contract.id) }} className="p-2 text-slate-500 hover:text-yellow-600 rounded-full hover:bg-slate-100 transition-colors" title="Archiver">
                                <ArchiveBoxIcon />
                            </button>
                        )}
                        {onDelete && (
                            <button onClick={() => { if(window.confirm(`Voulez-vous vraiment supprimer ${isArchive ? 'définitivement' : ''} le contrat de ${contract.firstName} ${contract.lastName}?`)) onDelete(contract.id) }} className="p-2 text-slate-500 hover:text-red-600 rounded-full hover:bg-red-50 transition-colors" title={isArchive ? "Supprimer définitivement" : "Supprimer"}>
                                <TrashIcon />
                            </button>
                        )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="p-6 text-center text-slate-500">
            <p>Aucun contrat à afficher.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContractTable;