import {
  Activity,
  ClipboardCheck,
  FileBadge,
  FileSpreadsheet,
  FileText,
  History,
  LayoutDashboard,
  Users,
} from 'lucide-react';

export const ROLE_CONFIG = {
  admin: {
    key: 'admin',
    portalLabel: 'Administrator Portal',
    sectionLabel: 'Admin Workspace',
    user: {
      name: 'Jordan M. Rivera',
      initials: 'JR',
      roleTitle: 'NSTP Administrator',
      meta: 'Office of the NSTP Director',
    },
    navItems: [
      {
        label: 'Dashboard Overview',
        to: '/admin',
        end: true,
        icon: LayoutDashboard,
        description: 'View key metrics, request volume, and recent NSTP activity.',
      },
      {
        label: 'Student Information',
        to: '/admin/student-information',
        icon: Users,
        description: 'Search and inspect enrolled NSTP student profiles and serial numbers.',
      },
      {
        label: 'Student Records / Excel Import',
        to: '/admin/student-records',
        icon: FileSpreadsheet,
        description: 'Prepare masterlist spreadsheets and review batch record imports.',
      },
      {
        label: 'Document Requests',
        to: '/admin/document-requests',
        icon: ClipboardCheck,
        badgeKey: 'pendingRequests',
        description: 'Review incoming NSTP document requests, approvals, and pickups.',
      },
      {
        label: 'Request Logs',
        to: '/admin/request-logs',
        icon: History,
        description: 'Audit status transitions and pickup records for every request.',
      },
      {
        label: 'Activity Logs',
        to: '/admin/activity-logs',
        icon: Activity,
        description: 'Monitor system-wide actions across records and document workflows.',
      },
    ],
  },
  faculty: {
    key: 'faculty',
    portalLabel: 'Faculty Portal',
    sectionLabel: 'Faculty Workspace',
    user: {
      name: 'Dr. Elena M. Cruz',
      initials: 'EC',
      roleTitle: 'NSTP CWTS Coordinator',
      meta: 'College of Engineering & IT Cluster',
    },
    navItems: [
      {
        label: 'Dashboard Overview',
        to: '/faculty',
        end: true,
        icon: LayoutDashboard,
        description: 'Track assigned NSTP students, pending reviews, and completion status.',
      },
      {
        label: 'Assigned Students',
        to: '/faculty/assigned-students',
        icon: Users,
        badgeKey: 'awaitingAcceptance',
        description: 'Review your assigned student roster, accept assignments, and preview grades.',
      },
    ],
  },
  student: {
    key: 'student',
    portalLabel: 'Student Portal',
    sectionLabel: 'Student Portal',
    user: {
      name: 'Alex M. Villanueva',
      initials: 'AV',
      roleTitle: 'BS Information Technology',
      meta: 'ID: 24-01842 · NSTP-CWTS',
      studentId: '24-01842',
    },
    navItems: [
      {
        label: 'Dashboard Overview',
        to: '/student',
        end: true,
        icon: LayoutDashboard,
        description: 'Access NSTP self-service document requests and certificates.',
      },
      {
        label: 'Document Requests',
        to: '/student/document-requests',
        icon: FileText,
        badgeKey: 'studentRequests',
        description: 'Submit new document requests and monitor approval status.',
      },
      {
        label: 'Certificate Generator',
        to: '/student/certificate-generator',
        icon: FileBadge,
        description: 'Preview and prepare official CLSU NSTP certificates.',
      },
    ],
  },
};
