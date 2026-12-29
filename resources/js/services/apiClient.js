/**
 * Laravel API client configuration prepared for future backend integration.
 * No live database queries or authentication calls are executed at this stage.
 */

export function getCsrfToken() {
  if (typeof document === 'undefined') return '';
  return document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';
}

export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_BASE_URL || '/api',
  endpoints: {
    health: '/health',
    auth: {
      login: '/auth/login',
      logout: '/auth/logout',
      me: '/auth/me',
    },
    students: {
      list: '/students',
      importExcel: '/students/import',
    },
    documentRequests: {
      list: '/document-requests',
      create: '/document-requests',
      updateStatus: (id) => `/document-requests/${id}/status`,
    },
    logs: {
      requests: '/logs/requests',
      activity: '/logs/activity',
    },
    faculty: {
      assignedStudents: '/faculty/assigned-students',
      acceptAssignment: (studentId) => `/faculty/assignments/${studentId}/accept`,
      submitGrade: (studentId) => `/faculty/assignments/${studentId}/grade`,
    },
    certificates: {
      preview: '/certificates/preview',
      generate: '/certificates/generate',
    },
  },
};
