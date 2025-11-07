
import React from 'react';

type IconProps = {
  className?: string;
  children: React.ReactNode;
};

const IconBase: React.FC<IconProps> = ({ className, children }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    width="24"
    height="24"
  >
    {children}
  </svg>
);


export const HomeIcon: React.FC<{className?: string}> = ({className}) => (
  <IconBase className={className || "h-6 w-6"}>
    <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8Z" />
  </IconBase>
);

export const DocumentIcon: React.FC<{className?: string}> = ({className}) => (
  <IconBase className={className || "h-6 w-6"}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Zm2 16H8v-2h8v2Zm0-4H8v-2h8v2Zm-3-5V3.5L18.5 9H13Z"/>
  </IconBase>
);

export const ClockIcon: React.FC<{className?: string}> = ({className}) => (
  <IconBase className={className || "h-6 w-6"}>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm4.5 14.5L11 13V7h1.5v5.2l4.5 2.7-.5 1.1Z" />
  </IconBase>
);

export const UserIcon: React.FC<{className?: string}> = ({className}) => (
  <IconBase className={className || "h-6 w-6"}>
    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4Zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4Z" />
  </IconBase>
);

export const ArchiveIcon: React.FC<{className?: string}> = ({className}) => (
  <IconBase className={className || "h-6 w-6"}>
    <path d="M20.54 5.23l-1.39-1.68C18.88 3.21 18.47 3 18 3H6c-.47 0-.88.21-1.16.55L3.46 5.23C3.17 5.57 3 6.02 3 6.5V19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6.5c0-.48-.17-.93-.46-1.27ZM12 17.5 6.5 12H10v-2h4v2h3.5L12 17.5Z"/>
  </IconBase>
);

export const UploadIcon: React.FC<{className?: string}> = ({className}) => (
  <IconBase className={className || "h-6 w-6"}>
    <path d="M9 16h6v-6h4l-7-7-7 7h4v6Zm-4 2h14v2H5v-2Z" />
  </IconBase>
);

export const DownloadIcon: React.FC<{className?: string}> = ({className}) => (
  <IconBase className={className || "h-6 w-6"}>
    <path d="M19 9h-4V3H9v6H5l7 7 7-7ZM5 18v2h14v-2H5Z" />
  </IconBase>
);

export const BellIcon: React.FC<{className?: string}> = ({className}) => (
  <IconBase className={className || "h-6 w-6"}>
    <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2Z" />
  </IconBase>
);

export const TrashIcon: React.FC<{className?: string}> = ({className}) => (
  <IconBase className={className || "h-5 w-5"}>
    <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4Z" />
  </IconBase>
);

export const ArchiveBoxIcon: React.FC<{className?: string}> = ({className}) => (
  <IconBase className={className || "h-5 w-5"}>
    <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Zm-3 10h-3v4h-2v-4H8l4-4 4 4Z"/>
  </IconBase>
);

export const EditIcon: React.FC<{className?: string}> = ({className}) => (
  <IconBase className={className || "h-5 w-5"}>
    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34a.9959.9959 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83Z" />
  </IconBase>
);

export const SearchIcon: React.FC<{className?: string}> = ({className}) => (
  <IconBase className={className || "h-5 w-5"}>
    <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5Z" />
  </IconBase>
);

export const PlusIcon: React.FC<{className?: string}> = ({className}) => (
  <IconBase className={className || "h-5 w-5"}>
    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
  </IconBase>
);

export const BriefcaseIcon: React.FC<{className?: string}> = ({className}) => (
  <IconBase className={className || "h-6 w-6"}>
    <path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z" />
  </IconBase>
);

export const UsersIcon: React.FC<{className?: string}> = ({className}) => (
  <IconBase className={className || "h-6 w-6"}>
    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
  </IconBase>
);

export const MaleIcon: React.FC<{className?: string}> = ({className}) => (
  <IconBase className={className || "h-6 w-6"}>
    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4Zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4Z" />
  </IconBase>
);
  
export const FemaleIcon: React.FC<{className?: string}> = ({className}) => (
  <IconBase className={className || "h-6 w-6"}>
    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4Zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4Z" />
  </IconBase>
);
