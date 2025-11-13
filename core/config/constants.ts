/**
 * Application Constants
 */

export const CONSTANTS = {
  // Pagination
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
  
  // Ratings
  MIN_RATING: 1,
  MAX_RATING: 5,
  
  // Password
  MIN_PASSWORD_LENGTH: 8,
  
  // Application Rules
  MAX_ACTIVE_APPLICATIONS: 1, // Prestador só pode se candidatar a uma vaga por vez
  
  // Job Expiration
  JOB_EXPIRATION_HOURS: 24, // Vagas expiram 24h após a data do evento
  
  // Worker Roles
  WORKER_ROLES: {
    BARTENDER: 'Bartender',
    WAITER: 'Garçom',
    BUSBOY: 'Copeiro',
  },
  
  // User Types
  USER_TYPES: {
    WORKER: 'Prestador de Serviço',
    EMPLOYER: 'Contratante',
  },
  
  // Job Status
  JOB_STATUS: {
    OPEN: 'Aberta',
    CLOSED: 'Fechada',
    CANCELLED: 'Cancelada',
    EXPIRED: 'Expirada',
  },
  
  // Application Status
  APPLICATION_STATUS: {
    PENDING: 'Pendente',
    ACCEPTED: 'Aceita',
    REJECTED: 'Rejeitada',
    CANCELLED: 'Cancelada',
  },
} as const;
