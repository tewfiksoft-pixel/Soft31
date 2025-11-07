
export enum ContractStatus {
  Active = 'Actif',
  Trial = 'En période d’essai',
  Terminated = 'Terminé',
}

export interface Contract {
  id: string;
  lastName: string;
  firstName: string;
  birthDate: string;
  gender: 'Homme' | 'Femme';
  position: string;
  department: string;
  hireDate: string;
  endDate: string;
  trialPeriodDays: number;
}

export interface ProcessedContract extends Contract {
  status: ContractStatus;
  daysRemaining: number;
  trialEndDate: Date;
  isExpiringSoon: boolean;
  isTrialEndingSoon: boolean;
}

export enum NotificationType {
  ContractExpiry = 'CONTRACT_EXPIRY',
  TrialPeriodEnd = 'TRIAL_PERIOD_END',
}

export interface Notification {
  id: string;
  type: NotificationType;
  message: string;
  contractId: string;
  contractName: string;
  date: Date;
  read: boolean;
}

export type ViewType = 'home' | 'all' | 'expiring' | 'trial' | 'archives' | 'import_export';