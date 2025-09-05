import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import DashboardLayout from '../../components/ui/DashboardLayout';
import AdminProfile from './AdminProfile';
import AdminHomePageNew from './AdminHomePageNew';
import AddStudent from './studentRelated/AddStudent';
import SeeComplains from './studentRelated/SeeComplains';
import ShowStudents from './studentRelated/ShowStudents';
import StudentAttendance from './studentRelated/StudentAttendance';
import StudentExamMarks from './studentRelated/StudentExamMarks';
import ViewStudent from './studentRelated/ViewStudent';
import AddNotice from './noticeRelated/AddNotice';
import ShowNotices from './noticeRelated/ShowNotices';
import ShowSubjects from './subjectRelated/ShowSubjects';
import SubjectForm from './subjectRelated/SubjectForm';
import ViewSubject from './subjectRelated/ViewSubject';
import AddTeacher from './teacherRelated/AddTeacher';
import ChooseClass from './teacherRelated/ChooseClass';
import ChooseSubject from './teacherRelated/ChooseSubject';
import ShowTeachers from './teacherRelated/ShowTeachers';
import TeacherDetails from './teacherRelated/TeacherDetails';
import AddClass from './classRelated/AddClass';
import ClassDetails from './classRelated/ClassDetails';
import ShowClasses from './classRelated/ShowClasses';
import Logout from '../Logout';

const AdminDashboardNew = () => {
  const { currentUser } = useSelector(state => state.user);
  
  // Convert existing sidebar items to new format
  const sidebarItems = [
    {
      path: "/",
      label: "Home",
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      )
    },
    {
      path: "/Admin/classes",
      label: "Classes",
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      )
    },
    {
      path: "/Admin/subjects",
      label: "Subjects",
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      )
    },
    {
      path: "/Admin/teachers",
      label: "Teachers",
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
        </svg>
      )
    },
    {
      path: "/Admin/students",
      label: "Students",
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      )
    },
    {
      path: "/Admin/notices",
      label: "Notices",
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
        </svg>
      )
    },
    {
      path: "/Admin/complains",
      label: "Complaints",
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ];

  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      title="Admin Dashboard"
      user={currentUser}
    >
      <Routes>
        <Route path="/" element={<AdminHomePageNew />} />
        <Route path='*' element={<Navigate to="/" />} />
        <Route path="/Admin/dashboard" element={<AdminHomePageNew />} />
        <Route path="/Admin/profile" element={<AdminProfile />} />
        <Route path="/Admin/complains" element={<SeeComplains />} />
        <Route path="/Admin/addnotice" element={<AddNotice />} />
        <Route path="/Admin/notices" element={<ShowNotices />} />
        <Route path="/Admin/subjects" element={<ShowSubjects />} />
        <Route path="/Admin/subjects/subject/:classID/:subjectID" element={<ViewSubject />} />
        <Route path="/Admin/subjects/chooseclass" element={<ChooseClass situation="Subject" />} />
        <Route path="/Admin/addsubject/:id" element={<SubjectForm />} />
        <Route path="/Admin/class/subject/:classID/:subjectID" element={<ViewSubject />} />
        <Route path="/Admin/subject/student/attendance/:studentID/:subjectID" element={<StudentAttendance situation="Subject" />} />
        <Route path="/Admin/subject/student/marks/:studentID/:subjectID" element={<StudentExamMarks situation="Subject" />} />
        <Route path="/Admin/addclass" element={<AddClass />} />
        <Route path="/Admin/classes" element={<ShowClasses />} />
        <Route path="/Admin/classes/class/:id" element={<ClassDetails />} />
        <Route path="/Admin/class/addstudents/:id" element={<AddStudent situation="Class" />} />
        <Route path="/Admin/addstudents" element={<AddStudent situation="Student" />} />
        <Route path="/Admin/students" element={<ShowStudents />} />
        <Route path="/Admin/students/student/:id" element={<ViewStudent />} />
        <Route path="/Admin/students/student/attendance/:id" element={<StudentAttendance situation="Student" />} />
        <Route path="/Admin/students/student/marks/:id" element={<StudentExamMarks situation="Student" />} />
        <Route path="/Admin/teachers" element={<ShowTeachers />} />
        <Route path="/Admin/teachers/teacher/:id" element={<TeacherDetails />} />
        <Route path="/Admin/teachers/chooseclass" element={<ChooseClass situation="Teacher" />} />
        <Route path="/Admin/teachers/choosesubject/:id" element={<ChooseSubject situation="Norm" />} />
        <Route path="/Admin/teachers/choosesubject/:classID/:teacherID" element={<ChooseSubject situation="Teacher" />} />
        <Route path="/Admin/teachers/addteacher/:id" element={<AddTeacher />} />
        <Route path="/logout" element={<Logout />} />
      </Routes>
    </DashboardLayout>
  );
};

export default AdminDashboardNew;

