"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { ROUTES } from "@/shared/constants/routes";
import { UserRole } from "@/shared/types/auth";

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push(ROUTES.AUTH.SIGNIN);
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  const renderAdminDashboard = () => (
    <div className="space-y-6">
      <div className="bg-white overflow-hidden shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Admin Dashboard</h3>
          <div className="mt-2 max-w-xl text-sm text-gray-500">
            <p>Manage the entire school system, users, and settings.</p>
          </div>
          <div className="mt-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <div className="bg-indigo-50 p-4 rounded-lg">
                <h4 className="font-medium text-indigo-900">User Management</h4>
                <p className="text-indigo-700 text-sm mt-1">Manage teachers, students, and staff</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-medium text-green-900">System Settings</h4>
                <p className="text-green-700 text-sm mt-1">Configure school policies and settings</p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <h4 className="font-medium text-purple-900">Reports & Analytics</h4>
                <p className="text-purple-700 text-sm mt-1">View comprehensive school reports</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTeacherDashboard = () => (
    <div className="space-y-6">
      <div className="bg-white overflow-hidden shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Teacher Dashboard</h3>
          <div className="mt-2 max-w-xl text-sm text-gray-500">
            <p>Manage your classes, grades, and student progress.</p>
          </div>
          <div className="mt-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium text-blue-900">My Classes</h4>
                <p className="text-blue-700 text-sm mt-1">View and manage your class schedule</p>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <h4 className="font-medium text-yellow-900">Grade Management</h4>
                <p className="text-yellow-700 text-sm mt-1">Enter and update student grades</p>
              </div>
              <div className="bg-teal-50 p-4 rounded-lg">
                <h4 className="font-medium text-teal-900">Student Progress</h4>
                <p className="text-teal-700 text-sm mt-1">Track individual student performance</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStudentDashboard = () => (
    <div className="space-y-6">
      <div className="bg-white overflow-hidden shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Student Dashboard</h3>
          <div className="mt-2 max-w-xl text-sm text-gray-500">
            <p>View your courses, grades, and academic progress.</p>
          </div>
          <div className="mt-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-medium text-green-900">My Courses</h4>
                <p className="text-green-700 text-sm mt-1">View your current course schedule</p>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg">
                <h4 className="font-medium text-orange-900">My Grades</h4>
                <p className="text-orange-700 text-sm mt-1">Check your academic performance</p>
              </div>
              <div className="bg-pink-50 p-4 rounded-lg">
                <h4 className="font-medium text-pink-900">Assignments</h4>
                <p className="text-pink-700 text-sm mt-1">View upcoming and past assignments</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const getDashboardContent = () => {
    switch (session.user.role) {
      case UserRole.ADMIN:
        return renderAdminDashboard();
      case UserRole.TEACHER:
        return renderTeacherDashboard();
      case UserRole.STUDENT:
        return renderStudentDashboard();
      default:
        return renderStudentDashboard();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Welcome, {session.user.name}!
              </h1>
              <p className="text-gray-600 mt-1">
                Role: {session.user.role?.charAt(0).toUpperCase() + session.user.role?.slice(1)}
              </p>
            </div>
            <Button
              variant="danger"
              onClick={() => router.push(ROUTES.AUTH.SIGNOUT)}
            >
              Sign Out
            </Button>
          </div>
          {getDashboardContent()}
        </div>
      </div>
    </div>
  );
}
