import { Navigate, Route, Routes } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import LoginPage from './pages/LoginPage';

import AdminOverviewPage from './pages/admin/AdminOverviewPage';
import StudentInformationPage from './pages/admin/StudentInformationPage';
import StudentRecordsImportPage from './pages/admin/StudentRecordsImportPage';
import DocumentRequestsPage from './pages/admin/DocumentRequestsPage';
import RequestLogsPage from './pages/admin/RequestLogsPage';
import ActivityLogsPage from './pages/admin/ActivityLogsPage';

import FacultyOverviewPage from './pages/faculty/FacultyOverviewPage';
import AssignedStudentsPage from './pages/faculty/AssignedStudentsPage';

import StudentOverviewPage from './pages/student/StudentOverviewPage';
import StudentDocumentRequestsPage from './pages/student/StudentDocumentRequestsPage';
import CertificateGeneratorPage from './pages/student/CertificateGeneratorPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />

      {/* Administrator Dashboard */}
      <Route path="/admin" element={<DashboardLayout role="admin" />}>
        <Route index element={<AdminOverviewPage />} />
        <Route path="student-information" element={<StudentInformationPage />} />
        <Route path="student-records" element={<StudentRecordsImportPage />} />
        <Route path="document-requests" element={<DocumentRequestsPage />} />
        <Route path="request-logs" element={<RequestLogsPage />} />
        <Route path="activity-logs" element={<ActivityLogsPage />} />
      </Route>

      {/* Faculty Dashboard */}
      <Route path="/faculty" element={<DashboardLayout role="faculty" />}>
        <Route index element={<FacultyOverviewPage />} />
        <Route path="assigned-students" element={<AssignedStudentsPage />} />
      </Route>

      {/* Student Dashboard */}
      <Route path="/student" element={<DashboardLayout role="student" />}>
        <Route index element={<StudentOverviewPage />} />
        <Route path="document-requests" element={<StudentDocumentRequestsPage />} />
        <Route path="certificate-generator" element={<CertificateGeneratorPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
