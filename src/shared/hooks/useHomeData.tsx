import { useState, useEffect } from 'react';
import { offeringsApi, teachersApi, subjectsApi } from '../api';
import { type Offering, type Teacher, type Subject } from '../types';

interface UseHomeDataReturn {
  courses: Offering[];
  teachers: Teacher[];
  subjects: Subject[];
  coursesLoading: boolean;
  teachersLoading: boolean;
  subjectsLoading: boolean;
  coursesError: string | null;
  teachersError: string | null;
  subjectsError: string | null;
  refetch: () => void;
}

export const useHomeData = (): UseHomeDataReturn => {
  const [courses, setCourses] = useState<Offering[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [teachersLoading, setTeachersLoading] = useState(true);
  const [subjectsLoading, setSubjectsLoading] = useState(true);
  const [coursesError, setCoursesError] = useState<string | null>(null);
  const [teachersError, setTeachersError] = useState<string | null>(null);
  const [subjectsError, setSubjectsError] = useState<string | null>(null);

  const fetchData = async () => {
    // Reset errors
    setCoursesError(null);
    setTeachersError(null);
    setSubjectsError(null);

    // Fetch featured courses
    try {
      setCoursesLoading(true);
      const featuredCourses = await offeringsApi.getFeaturedOfferings(6);
      setCourses(featuredCourses);
    } catch (error: any) {
      console.error('Error fetching featured courses:', error);
      setCoursesError(error.message || 'Không thể tải khóa học');
    } finally {
      setCoursesLoading(false);
    }

    // Fetch approved teachers
    try {
      setTeachersLoading(true);
      const approvedTeachers = await teachersApi.getApprovedTeachers();
      setTeachers(approvedTeachers.slice(0, 6)); // Limit to 6 for display
    } catch (error: any) {
      console.error('Error fetching teachers:', error);
      setTeachersError(error.message || 'Không thể tải danh sách giáo viên');
    } finally {
      setTeachersLoading(false);
    }

    // Fetch subjects
    try {
      setSubjectsLoading(true);
      const subjectsData = await subjectsApi.getSubjects();
      setSubjects(subjectsData);
    } catch (error: any) {
      console.error('Error fetching subjects:', error);
      setSubjectsError(error.message || 'Không thể tải danh mục môn học');
    } finally {
      setSubjectsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const refetch = () => {
    fetchData();
  };

  return {
    courses,
    teachers,
    subjects,
    coursesLoading,
    teachersLoading,
    subjectsLoading,
    coursesError,
    teachersError,
    subjectsError,
    refetch,
  };
};
