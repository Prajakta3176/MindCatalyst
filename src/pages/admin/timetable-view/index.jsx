import React, { useState, useEffect } from 'react';
// import Header from '../../../components/ui/Header';
import Sidebar from '../../../components/ui/Sidebar';
import ViewToggle from './components/ViewToggle';
import FilterPanel from './components/FilterPanel';
import GridView from './components/GridView';
import CalendarView from './components/CalendarView';
import CourseDetailModal from './components/CourseDetailModal';
import ExportPanel from './components/ExportPanel';
import RoleBasedView from './components/RoleBasedView';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const TimetableView = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [currentView, setCurrentView] = useState('grid');
  const [userRole, setUserRole] = useState('admin');
  const [filters, setFilters] = useState({
    program: 'all',
    semester: 'all',
    faculty: 'all',
    room: 'all',
    courseType: 'all'
  });
  const [isFilterExpanded, setIsFilterExpanded] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [isExportPanelOpen, setIsExportPanelOpen] = useState(false);
  const [showRoleView, setShowRoleView] = useState(false);

  // Mock timetable data
  // const mockTimetableData = [
  //   {
  //     id: 1,
  //     code: 'CS309',
  //     name: 'Data Structures and Algorithms',
  //     day: 'Monday',
  //     timeSlot: '09:00 - 10:00',
  //     startTime: '09:00',
  //     endTime: '10:00',
  //     faculty: 'Dr. Rajesh Sharma',
  //     facultyDepartment: 'Computer Science',
  //     facultyEmail: 'rajesh.sharma@university.edu',
  //     facultyPhone: '+91 98765 43210',
  //     room: 'Room 101',
  //     roomCapacity: 60,
  //     building: 'Academic Block A',
  //     floor: 'Ground Floor',
  //     facilities: 'Projector, AC, WiFi',
  //     type: 'theory',
  //     category: 'Major',
  //     credits: 4,
  //     duration: 60,
  //     studentEnrolled: true,
  //     description: `This course covers fundamental data structures including arrays, linked lists, stacks, queues, trees, and graphs. Students will learn to analyze algorithms and implement efficient solutions to computational problems.`,
  //     prerequisites: ['CS101 - Programming Fundamentals', 'MATH201 - Discrete Mathematics']
  //   },
  //   {
  //     id: 2,
  //     code: 'CS302L',
  //     name: 'Data Structures Lab',
  //     day: 'Monday',
  //     timeSlot: '10:00 - 11:00',
  //     startTime: '10:00',
  //     endTime: '12:00',
  //     faculty: 'Prof. Priya Gupta',
  //     facultyDepartment: 'Computer Science',
  //     facultyEmail: 'priya.gupta@university.edu',
  //     facultyPhone: '+91 98765 43211',
  //     room: 'CS Lab 1',
  //     roomCapacity: 30,
  //     building: 'Academic Block B',
  //     floor: 'First Floor',
  //     facilities: 'Computers, Projector, AC',
  //     type: 'lab',
  //     category: 'Major',
  //     credits: 2,
  //     duration: 120,
  //     studentEnrolled: true,
  //     description: `Practical implementation of data structures concepts learned in theory. Students will code various data structures and algorithms using C++ programming language.`,
  //     prerequisites: ['CS301 - Data Structures and Algorithms']
  //   },
  //   {
  //     id: 2,
  //     code: 'CS302L',
  //     name: 'Data Structures Lab',
  //     day: 'Tuesday',
  //     timeSlot: '10:00 - 11:00',
  //     startTime: '10:00',
  //     endTime: '12:00',
  //     faculty: 'Prof. Priya Gupta',
  //     facultyDepartment: 'Computer Science',
  //     facultyEmail: 'priya.gupta@university.edu',
  //     facultyPhone: '+91 98765 43211',
  //     room: 'CS Lab 1',
  //     roomCapacity: 30,
  //     building: 'Academic Block B',
  //     floor: 'First Floor',
  //     facilities: 'Computers, Projector, AC',
  //     type: 'lab',
  //     category: 'Major',
  //     credits: 2,
  //     duration: 120,
  //     studentEnrolled: true,
  //     description: `Practical implementation of data structures concepts learned in theory. Students will code various data structures and algorithms using C++ programming language.`,
  //     prerequisites: ['CS301 - Data Structures and Algorithms']
  //   },
  //   {
  //     id: 3,
  //     code: 'MATH301',
  //     name: 'Linear Algebra',
  //     day: 'Tuesday',
  //     timeSlot: '09:00 - 10:00',
  //     startTime: '09:00',
  //     endTime: '10:00',
  //     faculty: 'Dr. Amit Singh',
  //     facultyDepartment: 'Mathematics',
  //     facultyEmail: 'amit.singh@university.edu',
  //     facultyPhone: '+91 98765 43212',
  //     room: 'Room 102',
  //     roomCapacity: 80,
  //     building: 'Academic Block A',
  //     floor: 'First Floor',
  //     facilities: 'Smart Board, AC, WiFi',
  //     type: 'theory',
  //     category: 'Minor',
  //     credits: 3,
  //     duration: 60,
  //     studentEnrolled: true,
  //     description: `Introduction to vector spaces, linear transformations, matrices, determinants, eigenvalues and eigenvectors with applications to computer science.`,
  //     prerequisites: ['MATH101 - Calculus I']
  //   },
  //   {
  //     id: 4,
  //     code: 'ENG201',
  //     name: 'Technical Communication',
  //     day: 'Wednesday',
  //     timeSlot: '11:00 - 12:00',
  //     startTime: '11:00',
  //     endTime: '12:00',
  //     faculty: 'Prof. Sunita Verma',
  //     facultyDepartment: 'English',
  //     facultyEmail: 'sunita.verma@university.edu',
  //     facultyPhone: '+91 98765 43213',
  //     room: 'Room 201',
  //     roomCapacity: 50,
  //     building: 'Academic Block C',
  //     floor: 'Second Floor',
  //     facilities: 'Audio System, Projector, AC',
  //     type: 'theory',
  //     category: 'Ability Enhancement',
  //     credits: 2,
  //     duration: 60,
  //     studentEnrolled: true,
  //     description: `Development of technical writing skills, presentation techniques, and professional communication for engineering students.`,
  //     prerequisites: []
  //   },
  //   {
  //     id: 5,
  //     code: 'CS303',
  //     name: 'Database Management Systems',
  //     day: 'Thursday',
  //     timeSlot: '14:00 - 15:00',
  //     startTime: '14:00',
  //     endTime: '15:00',
  //     faculty: 'Dr. Vikash Kumar',
  //     facultyDepartment: 'Computer Science',
  //     facultyEmail: 'vikash.kumar@university.edu',
  //     facultyPhone: '+91 98765 43214',
  //     room: 'Room 103',
  //     roomCapacity: 70,
  //     building: 'Academic Block A',
  //     floor: 'Ground Floor',
  //     facilities: 'Projector, AC, WiFi, Smart Board',
  //     type: 'theory',
  //     category: 'Major',
  //     credits: 4,
  //     duration: 60,
  //     studentEnrolled: true,
  //     description: `Comprehensive study of database concepts, relational model, SQL, normalization, transaction processing, and database design principles.`,
  //     prerequisites: ['CS201 - Programming in Java']
  //   },
  //   {
  //     id: 6,
  //     code: 'CS304L',
  //     name: 'DBMS Lab',
  //     day: 'Friday',
  //     timeSlot: '15:00 - 16:00',
  //     startTime: '15:00',
  //     endTime: '17:00',
  //     faculty: 'Dr. Vikash Kumar',
  //     facultyDepartment: 'Computer Science',
  //     facultyEmail: 'vikash.kumar@university.edu',
  //     facultyPhone: '+91 98765 43214',
  //     room: 'CS Lab 2',
  //     roomCapacity: 30,
  //     building: 'Academic Block B',
  //     floor: 'First Floor',
  //     facilities: 'Database Servers, Computers, Projector',
  //     type: 'lab',
  //     category: 'Major',
  //     credits: 2,
  //     duration: 120,
  //     studentEnrolled: true,
  //     description: `Hands-on experience with database creation, SQL queries, stored procedures, triggers, and database administration using MySQL and Oracle.`,
  //     prerequisites: ['CS303 - Database Management Systems']
  //   }
  // ];


// const mockTimetableData = [
//   // ---------- MONDAY (no idle gaps; lunch 12-13) ----------
//   { id: 1101, code: 'CS309',   name: 'Data Structures & Algorithms',   day: 'Monday',    startTime: '09:00', endTime: '10:00', timeSlot: '09:00 - 10:00', faculty: 'Dr. Rajesh Sharma', room: 'Room 101', type: 'theory', category: 'Major', credits: 4, duration: 60 },
//   { id: 1102, code: 'CS302L',  name: 'Data Structures Lab',            day: 'Monday',    startTime: '10:00', endTime: '11:00', timeSlot: '10:00 - 11:00', faculty: 'Prof. Priya Gupta', room: 'CS Lab 1', type: 'lab', category: 'Major', credits: 2, duration: 120 },
//   { id: 1102, code: 'CS302L',  name: 'Data Structures Lab',            day: 'Monday',    startTime: '11:00', endTime: '12:00', timeSlot: '11:00 - 12:00', faculty: 'Prof. Priya Gupta', room: 'CS Lab 1', type: 'lab', category: 'Major', credits: 2, duration: 120 },
//   { id: 1103, code: 'BREAK',   name: 'Lunch Break',                    day: 'Monday',    startTime: '12:00', endTime: '13:00', timeSlot: '12:00 - 13:00', room: 'Common', type: 'break' },
//   { id: 1104, code: 'SE401',   name: 'Software Engineering',           day: 'Monday',    startTime: '13:00', endTime: '14:00', timeSlot: '13:00 - 14:00', faculty: 'Prof. Rajeev Mehta', room: 'Room 101', type: 'theory', category: 'Major', credits: 3, duration: 60 },
//   { id: 1105, code: 'DS401',   name: 'Intro to Data Science',          day: 'Monday',    startTime: '14:00', endTime: '15:00', timeSlot: '14:00 - 15:00', faculty: 'Dr. Neeta Kapoor', room: 'Room 201', type: 'theory', category: 'Minor', credits: 3, duration: 60 },
//   { id: 1106, code: 'ENG201',  name: 'Technical Communication',        day: 'Monday',    startTime: '15:00', endTime: '16:00', timeSlot: '15:00 - 16:00', faculty: 'Prof. Sunita Verma', room: 'Room 201', type: 'theory', category: 'Ability Enhancement', credits: 2, duration: 60 },
//   { id: 1107, code: 'NW401',   name: 'Computer Networks',              day: 'Monday',    startTime: '16:00', endTime: '17:00', timeSlot: '16:00 - 17:00', faculty: 'Dr. Ajay Reddy', room: 'Room 102', type: 'theory', category: 'Major', credits: 3, duration: 60 },

//   // ---------- TUESDAY (continuous) ----------
//   { id: 1201, code: 'MATH301', name: 'Linear Algebra',                 day: 'Tuesday',   startTime: '09:00', endTime: '10:00', timeSlot: '09:00 - 10:00', faculty: 'Dr. Amit Singh', room: 'Room 102', type: 'theory', category: 'Minor', credits: 3, duration: 60 },
//   { id: 1202, code: 'CS303',   name: 'Database Management Systems',    day: 'Tuesday',   startTime: '10:00', endTime: '11:00', timeSlot: '10:00 - 11:00', faculty: 'Dr. Vikash Kumar', room: 'Room 103', type: 'theory', category: 'Major', credits: 4, duration: 60 },
//   { id: 1203, code: 'CS302T',  name: 'DS - Tutorial',                  day: 'Tuesday',   startTime: '11:00', endTime: '12:00', timeSlot: '11:00 - 12:00', faculty: 'Dr. Rajesh Sharma', room: 'Room 101', type: 'theory', category: 'Major', credits: 0, duration: 60 },
//   { id: 1204, code: 'BREAK',   name: 'Lunch Break',                    day: 'Tuesday',   startTime: '12:00', endTime: '13:00', timeSlot: '12:00 - 13:00', room: 'Common', type: 'break' },
//   { id: 1205, code: 'SE402L',  name: 'Software Engineering Lab',       day: 'Tuesday',   startTime: '13:00', endTime: '14:00', timeSlot: '13:00 - 14:00', faculty: 'Prof. Rajeev Mehta', room: 'CS Lab 1', type: 'lab', category: 'Major', credits: 1, duration: 120 }, // 13-15
//   { id: 1205, code: 'SE402L',  name: 'Software Engineering Lab',       day: 'Tuesday',   startTime: '14:00', endTime: '15:00', timeSlot: '14:00 - 15:00', faculty: 'Prof. Rajeev Mehta', room: 'CS Lab 1', type: 'lab', category: 'Major', credits: 1, duration: 120 }, // 13-15
//   { id: 1206, code: 'UX401',   name: 'UI/UX Design',                   day: 'Tuesday',   startTime: '15:00', endTime: '16:00', timeSlot: '15:00 - 16:00', faculty: 'Ms. Rina Das', room: 'Room 201', type: 'theory', category: 'Minor', credits: 2, duration: 60 },
//   { id: 1207, code: 'CS305',   name: 'Cybersecurity Basics',           day: 'Tuesday',   startTime: '16:00', endTime: '17:00', timeSlot: '16:00 - 17:00', faculty: 'Dr. Nikhil Rao', room: 'Room 103', type: 'theory', category: 'Minor', credits: 3, duration: 60 },

//   // ---------- WEDNESDAY (continuous) ----------
//   { id: 1301, code: 'DS401',   name: 'Intro to Data Science',          day: 'Wednesday', startTime: '09:00', endTime: '10:00', timeSlot: '09:00 - 10:00', faculty: 'Dr. Neeta Kapoor', room: 'Room 201', type: 'theory', category: 'Minor', credits: 3, duration: 60 },
//   { id: 1302, code: 'CS302L-B',name: 'Data Structures Lab (Group B)',  day: 'Wednesday', startTime: '10:00', endTime: '11:00', timeSlot: '10:00 - 11:00', faculty: 'Prof. Priya Gupta', room: 'CS Lab 2', type: 'lab', category: 'Major', credits: 2, duration: 120 },
//   { id: 1302, code: 'CS302L-B',name: 'Data Structures Lab (Group B)',  day: 'Wednesday', startTime: '11:00', endTime: '12:00', timeSlot: '11:00 - 12:00', faculty: 'Prof. Priya Gupta', room: 'CS Lab 2', type: 'lab', category: 'Major', credits: 2, duration: 120 },
//   { id: 1303, code: 'BREAK',   name: 'Lunch Break',                    day: 'Wednesday', startTime: '12:00', endTime: '13:00', timeSlot: '12:00 - 13:00', room: 'Common', type: 'break' },
//   { id: 1304, code: 'ENG201',  name: 'Technical Communication',        day: 'Wednesday', startTime: '13:00', endTime: '14:00', timeSlot: '13:00 - 14:00', faculty: 'Prof. Sunita Verma', room: 'Room 201', type: 'theory', category: 'Ability Enhancement', credits: 2, duration: 60 },
//   { id: 1305, code: 'CS303',   name: 'Database Management Systems',    day: 'Wednesday', startTime: '14:00', endTime: '15:00', timeSlot: '14:00 - 15:00', faculty: 'Dr. Vikash Kumar', room: 'Room 103', type: 'theory', category: 'Major', credits: 4, duration: 60 },
//   { id: 1306, code: 'NW402',   name: 'Advanced Networks',             day: 'Wednesday', startTime: '15:00', endTime: '16:00', timeSlot: '15:00 - 16:00', faculty: 'Dr. S. K. Nair', room: 'Room 102', type: 'theory', category: 'Major', credits: 3, duration: 60 },
//   { id: 1307, code: 'LAB-SLOT',name: 'Department Practice',            day: 'Wednesday', startTime: '16:00', endTime: '17:00', timeSlot: '16:00 - 17:00', faculty: 'Various', room: 'Multipurpose Lab', type: 'practical', category: 'Support', credits: 0, duration: 60 },

//   // ---------- THURSDAY (continuous) ----------
//   { id: 1401, code: 'CS309',   name: 'Data Structures & Algorithms',   day: 'Thursday',  startTime: '09:00', endTime: '10:00', timeSlot: '09:00 - 10:00', faculty: 'Dr. Rajesh Sharma', room: 'Room 102', type: 'theory', category: 'Major', credits: 4, duration: 60 },
//   { id: 1402, code: 'MATH301', name: 'Linear Algebra',                 day: 'Thursday',  startTime: '10:00', endTime: '11:00', timeSlot: '10:00 - 11:00', faculty: 'Dr. Amit Singh', room: 'Room 102', type: 'theory', category: 'Minor', credits: 3, duration: 60 },
//   { id: 1403, code: 'CS305',   name: 'Cybersecurity Basics',           day: 'Thursday',  startTime: '11:00', endTime: '12:00', timeSlot: '11:00 - 12:00', faculty: 'Dr. Nikhil Rao', room: 'Room 103', type: 'theory', category: 'Minor', credits: 3, duration: 60 },
//   { id: 1404, code: 'BREAK',   name: 'Lunch Break',                    day: 'Thursday',  startTime: '12:00', endTime: '13:00', timeSlot: '12:00 - 13:00', room: 'Common', type: 'break' },
//   { id: 1405, code: 'DS401-T', name: 'Data Science - Tutorial',        day: 'Thursday',  startTime: '13:00', endTime: '14:00', timeSlot: '13:00 - 14:00', faculty: 'Dr. Neeta Kapoor', room: 'Room 201', type: 'theory', category: 'Minor', credits: 0, duration: 60 },
//   { id: 1406, code: 'CS304L',  name: 'DBMS Lab',                       day: 'Thursday',  startTime: '14:00', endTime: '15:00', timeSlot: '14:00 - 15:00', faculty: 'Dr. Vikash Kumar', room: 'CS Lab 2', type: 'lab', category: 'Major', credits: 2, duration: 120 },
//   { id: 1406, code: 'CS304L',  name: 'DBMS Lab',                       day: 'Thursday',  startTime: '15:00', endTime: '16:00', timeSlot: '15:00 - 16:00', faculty: 'Dr. Vikash Kumar', room: 'CS Lab 2', type: 'lab', category: 'Major', credits: 2, duration: 120 },
//   { id: 1407, code: 'UX402',   name: 'Interaction Design',             day: 'Thursday',  startTime: '16:00', endTime: '17:00', timeSlot: '16:00 - 17:00', faculty: 'Ms. Rina Das', room: 'Room 201', type: 'theory', category: 'Minor', credits: 2, duration: 60 },

//   // ---------- FRIDAY (continuous) ----------
//   { id: 1501, code: 'ENG201',  name: 'Technical Communication',        day: 'Friday',    startTime: '09:00', endTime: '10:00', timeSlot: '09:00 - 10:00', faculty: 'Prof. Sunita Verma', room: 'Room 201', type: 'theory', category: 'Ability Enhancement', credits: 2, duration: 60 },
//   { id: 1502, code: 'CS309-T', name: 'DS Tutorial',                    day: 'Friday',    startTime: '10:00', endTime: '11:00', timeSlot: '10:00 - 11:00', faculty: 'Dr. Rajesh Sharma', room: 'Room 103', type: 'theory', category: 'Major', credits: 0, duration: 60 },
//   { id: 1503, code: 'NW401-T', name: 'Networks Tutorial',              day: 'Friday',    startTime: '11:00', endTime: '12:00', timeSlot: '11:00 - 12:00', faculty: 'Dr. S. K. Nair', room: 'Room 102', type: 'theory', category: 'Major', credits: 0, duration: 60 },
//   { id: 1504, code: 'BREAK',   name: 'Lunch Break',                    day: 'Friday',    startTime: '12:00', endTime: '13:00', timeSlot: '12:00 - 13:00', room: 'Common', type: 'break' },
//   { id: 1505, code: 'SE401-P', name: 'Software Engineering - Practice',day: 'Friday',    startTime: '13:00', endTime: '14:00', timeSlot: '13:00 - 14:00', faculty: 'Prof. Rajeev Mehta', room: 'Room 101', type: 'practical', category: 'Major', credits: 0, duration: 60 },
//   { id: 1506, code: 'SE402L-F',name: 'Software Engineering Lab (F)',   day: 'Friday',    startTime: '14:00', endTime: '15:00', timeSlot: '14:00 - 15:00', faculty: 'Prof. Rajeev Mehta', room: 'CS Lab 1', type: 'lab', category: 'Major', credits: 1, duration: 120 },
//   { id: 1506, code: 'SE402L-F',name: 'Software Engineering Lab (F)',   day: 'Friday',    startTime: '15:00', endTime: '16:00', timeSlot: '15:00 - 16:00', faculty: 'Prof. Rajeev Mehta', room: 'CS Lab 1', type: 'lab', category: 'Major', credits: 1, duration: 120 },
//   { id: 1507, code: 'DS-PRA',  name: 'Data Science Practice',           day: 'Friday',    startTime: '16:00', endTime: '17:00', timeSlot: '16:00 - 17:00', faculty: 'Dr. Neeta Kapoor', room: 'Room 201', type: 'practical', category: 'Minor', credits: 0, duration: 60 }
// ];

 const mockTimetableData = [
  // ---------- MONDAY (continuous 09:00-17:00 except lunch 12-13) ----------
  // { id: 1101, code: 'CS309',   name: 'Data Structures & Algorithms', day: 'Monday',    startTime: '09:00', endTime: '10:00', timeSlot: '09:00 - 10:00', faculty: 'Dr. Rajesh Sharma', room: 'Room 101', type: 'theory', category: 'Major', credits: 4, duration: 60 },
  // { id: 1102, code: 'CS302L',  name: 'Data Structures Lab',          day: 'Monday',    startTime: '10:00', endTime: '11:00', timeSlot: '10:00 - 11:00', faculty: 'Prof. Priya Gupta', room: 'CS Lab 1', type: 'lab', category: 'Major', credits: 2, duration: 60 },
  { id: 1103, code: 'CS302L',  name: 'Data Structures Lab',          day: 'Monday',    startTime: '11:00', endTime: '12:00', timeSlot: '11:00 - 12:00', faculty: 'Prof. Priya Gupta', room: 'CS Lab 1', type: 'lab', category: 'Major', credits: 2, duration: 60 },
  { id: 1104, code: 'BREAK',   name: 'Lunch Break',                  day: 'Monday',    startTime: '12:00', endTime: '13:00', timeSlot: '12:00 - 13:00', room: 'Common', type: 'break' },
  { id: 1105, code: 'SE401',   name: 'Software Engineering',         day: 'Monday',    startTime: '13:00', endTime: '14:00', timeSlot: '13:00 - 14:00', faculty: 'Prof. Rajeev Mehta', room: 'Room 101', type: 'theory', category: 'Major', credits: 3, duration: 60 },
  { id: 1106, code: 'DS401',   name: 'Intro to Data Science',        day: 'Monday',    startTime: '14:00', endTime: '15:00', timeSlot: '14:00 - 15:00', faculty: 'Dr. Neeta Kapoor', room: 'Room 201', type: 'theory', category: 'Minor', credits: 3, duration: 60 },
  { id: 1107, code: 'ENG201',  name: 'Technical Communication',      day: 'Monday',    startTime: '15:00', endTime: '16:00', timeSlot: '15:00 - 16:00', faculty: 'Prof. Sunita Verma', room: 'Room 201', type: 'theory', category: 'Ability Enhancement', credits: 2, duration: 60 },
  { id: 1108, code: 'NW401',   name: 'Computer Networks',            day: 'Monday',    startTime: '16:00', endTime: '17:00', timeSlot: '16:00 - 17:00', faculty: 'Dr. Ajay Reddy', room: 'Room 102', type: 'theory', category: 'Major', credits: 3, duration: 60 },

  // ---------- TUESDAY (continuous) ----------
  { id: 1201, code: 'MATH301', name: 'Linear Algebra',               day: 'Tuesday',   startTime: '09:00', endTime: '10:00', timeSlot: '09:00 - 10:00', faculty: 'Dr. Amit Singh', room: 'Room 102', type: 'theory', category: 'Minor', credits: 3, duration: 60 },
  { id: 1202, code: 'CS303',   name: 'Database Management Systems',  day: 'Tuesday',   startTime: '10:00', endTime: '11:00', timeSlot: '10:00 - 11:00', faculty: 'Dr. Vikash Kumar', room: 'Room 103', type: 'theory', category: 'Major', credits: 4, duration: 60 },
  { id: 1203, code: 'CS302T',  name: 'DS - Tutorial',                day: 'Tuesday',   startTime: '11:00', endTime: '12:00', timeSlot: '11:00 - 12:00', faculty: 'Dr. Rajesh Sharma', room: 'Room 101', type: 'theory', category: 'Major', credits: 0, duration: 60 },
  { id: 1204, code: 'BREAK',   name: 'Lunch Break',                  day: 'Tuesday',   startTime: '12:00', endTime: '13:00', timeSlot: '12:00 - 13:00', room: 'Common', type: 'break' },
  { id: 1205, code: 'SE402L',  name: 'Software Engineering Lab',     day: 'Tuesday',   startTime: '13:00', endTime: '14:00', timeSlot: '13:00 - 14:00', faculty: 'Prof. Rajeev Mehta', room: 'CS Lab 1', type: 'lab', category: 'Major', credits: 1, duration: 60 },
  { id: 1206, code: 'SE402L',  name: 'Software Engineering Lab',     day: 'Tuesday',   startTime: '14:00', endTime: '15:00', timeSlot: '14:00 - 15:00', faculty: 'Prof. Rajeev Mehta', room: 'CS Lab 1', type: 'lab', category: 'Major', credits: 1, duration: 60 },
  { id: 1207, code: 'UX401',   name: 'UI/UX Design',                 day: 'Tuesday',   startTime: '15:00', endTime: '16:00', timeSlot: '15:00 - 16:00', faculty: 'Ms. Rina Das', room: 'Room 201', type: 'theory', category: 'Minor', credits: 2, duration: 60 },
  // { id: 1208, code: 'CS305',   name: 'Cybersecurity Basics',         day: 'Tuesday',   startTime: '16:00', endTime: '17:00', timeSlot: '16:00 - 17:00', faculty: 'Dr. Nikhil Rao', room: 'Room 103', type: 'theory', category: 'Minor', credits: 3, duration: 60 },

  // ---------- WEDNESDAY (one free slot at 16:00-17:00) ----------
  { id: 1301, code: 'DS401',   name: 'Intro to Data Science',        day: 'Wednesday', startTime: '09:00', endTime: '10:00', timeSlot: '09:00 - 10:00', faculty: 'Dr. Neeta Kapoor', room: 'Room 201', type: 'theory', category: 'Minor', credits: 3, duration: 60 },
  { id: 1305, code: 'ENG201',  name: 'Technical Communication',      day: 'Wednesday', startTime: '10:00', endTime: '11:00', timeSlot: '10:00 - 11:00', faculty: 'Prof. Sunita Verma', room: 'Room 201', type: 'theory', category: 'Ability Enhancement', credits: 2, duration: 60 },
  { id: 1302, code: 'CS302L-B',name: 'Data Structures Lab (Grp B)',  day: 'Wednesday', startTime: '11:00', endTime: '12:00', timeSlot: '11:00 - 12:00', faculty: 'Prof. Priya Gupta', room: 'CS Lab 2', type: 'lab', category: 'Major', credits: 2, duration: 60 },
  { id: 1303, code: 'CS302L-B',name: 'Data Structures Lab (Grp B)',  day: 'Wednesday', startTime: '12:00', endTime: '13:00', timeSlot: '12:00 - 13:00', faculty: 'Prof. Priya Gupta', room: 'CS Lab 2', type: 'lab', category: 'Major', credits: 2, duration: 60 },
  // { id: 1304, code: 'BREAK',   name: 'Lunch Break',                  day: 'Wednesday', startTime: '12:00', endTime: '13:00', timeSlot: '12:00 - 13:00', room: 'Common', type: 'break' },
  // { id: 1306, code: 'CS303-T', name: 'DBMS Tutorial',                day: 'Wednesday', startTime: '14:00', endTime: '15:00', timeSlot: '14:00 - 15:00', faculty: 'Dr. Vikash Kumar', room: 'Room 103', type: 'theory', category: 'Major', credits: 0, duration: 60 },
  // { id: 1307, code: 'NW402',   name: 'Advanced Networks',            day: 'Wednesday', startTime: '15:00', endTime: '16:00', timeSlot: '15:00 - 16:00', faculty: 'Dr. S. K. Nair', room: 'Room 102', type: 'theory', category: 'Major', credits: 3, duration: 60 },
  // Wednesday 16:00-17:00 left free intentionally

  // ---------- THURSDAY (continuous) ----------
  { id: 1401, code: 'CS309',   name: 'Data Structures & Algorithms', day: 'Thursday',  startTime: '09:00', endTime: '10:00', timeSlot: '09:00 - 10:00', faculty: 'Dr. Rajesh Sharma', room: 'Room 102', type: 'theory', category: 'Major', credits: 4, duration: 60 },
  { id: 1402, code: 'MATH301', name: 'Linear Algebra',               day: 'Thursday',  startTime: '10:00', endTime: '11:00', timeSlot: '10:00 - 11:00', faculty: 'Dr. Amit Singh', room: 'Room 102', type: 'theory', category: 'Minor', credits: 3, duration: 60 },
  { id: 1403, code: 'CS305',   name: 'Cybersecurity Basics',         day: 'Thursday',  startTime: '11:00', endTime: '12:00', timeSlot: '11:00 - 12:00', faculty: 'Dr. Nikhil Rao', room: 'Room 103', type: 'theory', category: 'Minor', credits: 3, duration: 60 },
  { id: 1404, code: 'BREAK',   name: 'Lunch Break',                  day: 'Thursday',  startTime: '12:00', endTime: '13:00', timeSlot: '12:00 - 13:00', room: 'Common', type: 'break' },
  { id: 1405, code: 'DS401-T', name: 'Data Science - Tutorial',      day: 'Thursday',  startTime: '13:00', endTime: '14:00', timeSlot: '13:00 - 14:00', faculty: 'Dr. Neeta Kapoor', room: 'Room 201', type: 'theory', category: 'Minor', credits: 0, duration: 60 },
  { id: 1406, code: 'CS304L',  name: 'DBMS Lab',                     day: 'Thursday',  startTime: '14:00', endTime: '15:00', timeSlot: '14:00 - 15:00', faculty: 'Dr. Vikash Kumar', room: 'CS Lab 2', type: 'lab', category: 'Major', credits: 2, duration: 60 },
  { id: 1407, code: 'CS304L',  name: 'DBMS Lab',                     day: 'Thursday',  startTime: '15:00', endTime: '16:00', timeSlot: '15:00 - 16:00', faculty: 'Dr. Vikash Kumar', room: 'CS Lab 2', type: 'lab', category: 'Major', credits: 2, duration: 60 },
  { id: 1408, code: 'UX402',   name: 'Interaction Design',           day: 'Thursday',  startTime: '16:00', endTime: '17:00', timeSlot: '16:00 - 17:00', faculty: 'Ms. Rina Das', room: 'Room 201', type: 'theory', category: 'Minor', credits: 2, duration: 60 },

  // ---------- FRIDAY (continuous) ----------
  { id: 1501, code: 'ENG201',  name: 'Technical Communication',      day: 'Friday',    startTime: '09:00', endTime: '10:00', timeSlot: '09:00 - 10:00', faculty: 'Prof. Sunita Verma', room: 'Room 201', type: 'theory', category: 'Ability Enhancement', credits: 2, duration: 60 },
  { id: 1502, code: 'CS309-T', name: 'DS Tutorial',                  day: 'Friday',    startTime: '10:00', endTime: '11:00', timeSlot: '10:00 - 11:00', faculty: 'Dr. Rajesh Sharma', room: 'Room 103', type: 'theory', category: 'Major', credits: 0, duration: 60 },
  { id: 1503, code: 'NW401-T', name: 'Networks Tutorial',            day: 'Friday',    startTime: '11:00', endTime: '12:00', timeSlot: '11:00 - 12:00', faculty: 'Dr. S. K. Nair', room: 'Room 102', type: 'theory', category: 'Major', credits: 0, duration: 60 },
  { id: 1504, code: 'BREAK',   name: 'Lunch Break',                  day: 'Friday',    startTime: '12:00', endTime: '13:00', timeSlot: '12:00 - 13:00', room: 'Common', type: 'break' },
  { id: 1505, code: 'SE401-P', name: 'Software Eng. - Practice',     day: 'Friday',    startTime: '13:00', endTime: '14:00', timeSlot: '13:00 - 14:00', faculty: 'Prof. Rajeev Mehta', room: 'Room 101', type: 'practical', category: 'Major', credits: 0, duration: 60 },
  { id: 1506, code: 'SE402L-F',name: 'Software Engineering Lab (F)', day: 'Friday',    startTime: '14:00', endTime: '15:00', timeSlot: '14:00 - 15:00', faculty: 'Prof. Rajeev Mehta', room: 'CS Lab 1', type: 'lab', category: 'Major', credits: 1, duration: 60 },
  { id: 1507, code: 'SE402L-F',name: 'Software Engineering Lab (F)', day: 'Friday',    startTime: '15:00', endTime: '16:00', timeSlot: '15:00 - 16:00', faculty: 'Prof. Rajeev Mehta', room: 'CS Lab 1', type: 'lab', category: 'Major', credits: 1, duration: 60 },
  { id: 1508, code: 'DS-PRA',  name: 'Data Science Practice',         day: 'Friday',    startTime: '16:00', endTime: '17:00', timeSlot: '16:00 - 17:00', faculty: 'Dr. Neeta Kapoor', room: 'Room 201', type: 'practical', category: 'Minor', credits: 0, duration: 60 }
];







  const [filteredData, setFilteredData] = useState(mockTimetableData);

  const roleOptions = [
    { value: 'admin', label: 'Administrator' },
    { value: 'faculty', label: 'Faculty Member' },
    { value: 'student', label: 'Student' }
  ];

  useEffect(() => {
    // Apply filters to timetable data
    let filtered = mockTimetableData;

    if (filters?.program !== 'all') {
      // Filter by program logic would go here
      filtered = filtered?.filter(course => {
        // Mock program filtering
        return true;
      });
    }

    if (filters?.semester !== 'all') {
      // Filter by semester logic would go here
      filtered = filtered?.filter(course => {
        // Mock semester filtering
        return true;
      });
    }

    if (filters?.faculty !== 'all') {
      const facultyNames = {
        'dr-sharma': 'Dr. Rajesh Sharma',
        'prof-gupta': 'Prof. Priya Gupta',
        'dr-singh': 'Dr. Amit Singh',
        'prof-verma': 'Prof. Sunita Verma',
        'dr-kumar': 'Dr. Vikash Kumar'
      };
      const selectedFacultyName = facultyNames?.[filters?.faculty];
      if (selectedFacultyName) {
        filtered = filtered?.filter(course => course?.faculty === selectedFacultyName);
      }
    }

    if (filters?.room !== 'all') {
      const roomNames = {
        'room-101': 'Room 101',
        'room-102': 'Room 102',
        'lab-cs1': 'CS Lab 1',
        'lab-cs2': 'CS Lab 2',
        'auditorium': 'Main Auditorium'
      };
      const selectedRoomName = roomNames?.[filters?.room];
      if (selectedRoomName) {
        filtered = filtered?.filter(course => course?.room === selectedRoomName);
      }
    }

    if (filters?.courseType !== 'all') {
      const typeMapping = {
        'major': 'Major',
        'minor': 'Minor',
        'ability': 'Ability Enhancement',
        'skill': 'Skill Enhancement',
        'value': 'Value Added'
      };
      const selectedType = typeMapping?.[filters?.courseType];
      if (selectedType) {
        filtered = filtered?.filter(course => course?.category === selectedType);
      }
    }

    setFilteredData(filtered);
  }, [filters]);

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      program: 'all',
      semester: 'all',
      faculty: 'all',
      room: 'all',
      courseType: 'all'
    });
  };

  const handleCourseClick = (course) => {
    setSelectedCourse(course);
  };

  const handleViewChange = (view) => {
    if (view === 'role') {
      setShowRoleView(true);
    } else {
      setShowRoleView(false);
      setCurrentView(view);
    }
  };

  const sidebarWidth = isSidebarCollapsed ? 'ml-16' : 'ml-60';

  return (
    <div className="min-h-screen bg-background">
      {/* <Header 
        onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        isMenuOpen={isSidebarOpen}
      /> */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />
      <main className={`pt-16 transition-all duration-300 ${sidebarWidth} lg:${sidebarWidth}`}>
        <div className="p-6 space-y-6">
          {/* Page Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Timetable View</h1>
              <p className="text-muted-foreground mt-1">
                Interactive schedule visualization with comprehensive filtering and export options
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              <Select
                options={roleOptions}
                value={userRole}
                onChange={setUserRole}
                className="w-40"
              />
              
              <Button
                variant={showRoleView ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleViewChange('role')}
                iconName="User"
                iconPosition="left"
                iconSize={16}
              >
                Role View
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsExportPanelOpen(true)}
                iconName="Download"
                iconPosition="left"
                iconSize={16}
              >
                Export
              </Button>
            </div>
          </div>

          {showRoleView ? (
            <RoleBasedView
              userRole={userRole}
              timetableData={filteredData}
              onViewChange={handleViewChange}
            />
          ) : (
            <>
              {/* View Controls */}
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <ViewToggle
                  currentView={currentView}
                  onViewChange={setCurrentView}
                />
                
                <div className="flex items-center gap-3">
                  <div className="text-sm text-muted-foreground">
                    Showing {filteredData?.length} of {mockTimetableData?.length} classes
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => window.location?.reload()}
                    iconName="RefreshCw"
                    iconSize={16}
                  >
                    Refresh
                  </Button>
                </div>
              </div>

              {/* Filters */}
              <FilterPanel
                filters={filters}
                onFilterChange={handleFilterChange}
                onClearFilters={handleClearFilters}
                isExpanded={isFilterExpanded}
                onToggleExpanded={() => setIsFilterExpanded(!isFilterExpanded)}
              />

              {/* Main Content */}
              <div className="bg-card border border-border rounded-lg p-6">
                {currentView === 'grid' ? (
                  <GridView
                    timetableData={filteredData}
                    onCourseClick={handleCourseClick}
                  />
                ) : (
                  <CalendarView
                    timetableData={filteredData}
                    onCourseClick={handleCourseClick}
                  />
                )}
              </div>

              {/* Empty State */}
              {filteredData?.length === 0 && (
                <div className="bg-card border border-border rounded-lg p-12 text-center">
                  <Icon name="Calendar" size={64} className="text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">No Classes Found</h3>
                  <p className="text-muted-foreground mb-6">
                    No classes match your current filter criteria. Try adjusting your filters or clearing them to see all classes.
                  </p>
                  <Button
                    variant="outline"
                    onClick={handleClearFilters}
                    iconName="RotateCcw"
                    iconPosition="left"
                    iconSize={16}
                  >
                    Clear All Filters
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </main>
      {/* Modals */}
      <CourseDetailModal
        course={selectedCourse}
        isOpen={!!selectedCourse}
        onClose={() => setSelectedCourse(null)}
      />
      <ExportPanel
        isOpen={isExportPanelOpen}
        onClose={() => setIsExportPanelOpen(false)}
      />
    </div>
  );
};

export default TimetableView;
