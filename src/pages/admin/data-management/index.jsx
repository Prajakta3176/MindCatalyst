import React, { useState, useEffect } from 'react';
// import Header from '../../../components/ui/Header';
import Sidebar from '../../../components/ui/Sidebar';
import Button from '../../../components/ui/Button';

import DataTypeTab from './components/DataTypeTab';
import UploadSection from './components/UploadSection';
import DataTable from './components/DataTable';
import AddRecordModal from './components/AddRecordModal';
import ValidationResults from './components/ValidationResults';

const DataManagement = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('students');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [validationResults, setValidationResults] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  // Mock data for different record types
  // Replace the studentsData initial state in your DataManagement component with the array below
// Fields included: id, name, email, rollNumber, department, semester, program, phone, status,
// majorSubject, minorSubject (nullable), backlogs (number), enrollmentYear, cgpa

const [studentsData, setStudentsData]  = useState([
  { id: 1, name: "Aarav Mehta", email: "aarav.mehta@college.edu", rollNumber: "IT2022001", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000001", status: "Active", majorSubject: "Information Technology", minorSubject: "Mathematics", backlogs: 0, backlogCourses: "", enrollmentYear: 2022, cgpa: 8.4 },
  { id: 2, name: "Sneha Kulkarni", email: "sneha.kulkarni@college.edu", rollNumber: "IT2022002", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000002", status: "Active", majorSubject: "Information Technology", minorSubject: "Data Science", backlogs: 0, backlogCourses: "", enrollmentYear: 2022, cgpa: 8.7 },
  { id: 3, name: "Rohan Patil", email: "rohan.patil@college.edu", rollNumber: "IT2022003", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000003", status: "Active", majorSubject: "Information Technology", minorSubject: null, backlogs: 1, backlogCourses: "IT305", enrollmentYear: 2022, cgpa: 7.1 },
  { id: 4, name: "Isha Deshmukh", email: "isha.deshmukh@college.edu", rollNumber: "IT2022004", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000004", status: "Active", majorSubject: "Information Technology", minorSubject: "AI & ML", backlogs: 0, backlogCourses: "", enrollmentYear: 2022, cgpa: 8.9 },
  { id: 5, name: "Kunal Sharma", email: "kunal.sharma@college.edu", rollNumber: "IT2022005", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000005", status: "Active", majorSubject: "Information Technology", minorSubject: "Cybersecurity", backlogs: 2, backlogCourses: "IT302,IT304", enrollmentYear: 2022, cgpa: 6.8 },
  { id: 6, name: "Pooja Verma", email: "pooja.verma@college.edu", rollNumber: "IT2022006", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000006", status: "Active", majorSubject: "Information Technology", minorSubject: "Cloud Computing", backlogs: 0, backlogCourses: "", enrollmentYear: 2022, cgpa: 8.1 },
  { id: 7, name: "Aditya Singh", email: "aditya.singh@college.edu", rollNumber: "IT2022007", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000007", status: "Active", majorSubject: "Information Technology", minorSubject: null, backlogs: 0, backlogCourses: "", enrollmentYear: 2022, cgpa: 7.8 },
  { id: 8, name: "Neha Kulkarni", email: "neha.kulkarni@college.edu", rollNumber: "IT2022008", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000008", status: "Active", majorSubject: "Information Technology", minorSubject: "UI/UX", backlogs: 0, backlogCourses: "", enrollmentYear: 2022, cgpa: 8.3 },
  { id: 9, name: "Vikram Rao", email: "vikram.rao@college.edu", rollNumber: "IT2022009", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000009", status: "Active", majorSubject: "Information Technology", minorSubject: "Networks", backlogs: 1, backlogCourses: "IT303", enrollmentYear: 2022, cgpa: 7.0 },
  { id: 10, name: "Maya Jain", email: "maya.jain@college.edu", rollNumber: "IT2022010", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000010", status: "Active", majorSubject: "Information Technology", minorSubject: "Data Science", backlogs: 0, backlogCourses: "", enrollmentYear: 2022, cgpa: 8.6 },
  { id: 11, name: "Sameer Khan", email: "sameer.khan@college.edu", rollNumber: "IT2022011", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000011", status: "Active", majorSubject: "Information Technology", minorSubject: "AI & ML", backlogs: 0, backlogCourses: "", enrollmentYear: 2022, cgpa: 8.0 },
  { id: 12, name: "Ritu Agarwal", email: "ritu.agarwal@college.edu", rollNumber: "IT2022012", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000012", status: "Active", majorSubject: "Information Technology", minorSubject: "Cybersecurity", backlogs: 0, backlogCourses: "", enrollmentYear: 2022, cgpa: 7.9 },
  { id: 13, name: "Harsh Gupta", email: "harsh.gupta@college.edu", rollNumber: "IT2022013", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000013", status: "Active", majorSubject: "Information Technology", minorSubject: null, backlogs: 3, backlogCourses: "IT301,IT302,IT303", enrollmentYear: 2022, cgpa: 5.9 },
  { id: 14, name: "Sonia Reddy", email: "sonia.reddy@college.edu", rollNumber: "IT2022014", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000014", status: "Active", majorSubject: "Information Technology", minorSubject: "Databases", backlogs: 0, backlogCourses: "", enrollmentYear: 2022, cgpa: 8.2 },
  { id: 15, name: "Tarun Bhatia", email: "tarun.bhatia@college.edu", rollNumber: "IT2022015", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000015", status: "Active", majorSubject: "Information Technology", minorSubject: "Software Engineering", backlogs: 0, backlogCourses: "", enrollmentYear: 2022, cgpa: 7.6 },
  { id: 16, name: "Anjali Mishra", email: "anjali.mishra@college.edu", rollNumber: "IT2022016", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000016", status: "Active", majorSubject: "Information Technology", minorSubject: "Cloud Computing", backlogs: 0, backlogCourses: "", enrollmentYear: 2022, cgpa: 8.5 },
  { id: 17, name: "Karan Verma", email: "karan.verma@college.edu", rollNumber: "IT2022017", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000017", status: "Active", majorSubject: "Information Technology", minorSubject: null, backlogs: 1, backlogCourses: "IT305", enrollmentYear: 2022, cgpa: 7.2 },
  { id: 18, name: "Meera Nair", email: "meera.nair@college.edu", rollNumber: "IT2022018", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000018", status: "Active", majorSubject: "Information Technology", minorSubject: "AI & ML", backlogs: 0, backlogCourses: "", enrollmentYear: 2022, cgpa: 8.8 },
  { id: 19, name: "Vijay Singh", email: "vijay.singh@college.edu", rollNumber: "IT2022019", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000019", status: "Active", majorSubject: "Information Technology", minorSubject: "Networks", backlogs: 0, backlogCourses: "", enrollmentYear: 2022, cgpa: 7.4 },
  { id: 20, name: "Prachi Shah", email: "prachi.shah@college.edu", rollNumber: "IT2022020", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000020", status: "Active", majorSubject: "Information Technology", minorSubject: "UI/UX", backlogs: 0, backlogCourses: "", enrollmentYear: 2022, cgpa: 8.0 },
  { id: 21, name: "Ankit Joshi", email: "ankit.joshi@college.edu", rollNumber: "IT2022021", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000021", status: "Active", majorSubject: "Information Technology", minorSubject: null, backlogs: 2, backlogCourses: "IT304,IT305", enrollmentYear: 2022, cgpa: 6.5 },
  { id: 22, name: "Rhea Kapoor", email: "rhea.kapoor@college.edu", rollNumber: "IT2022022", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000022", status: "Active", majorSubject: "Information Technology", minorSubject: "Data Science", backlogs: 0, backlogCourses: "", enrollmentYear: 2022, cgpa: 8.4 },
  { id: 23, name: "Yash Malhotra", email: "yash.malhotra@college.edu", rollNumber: "IT2022023", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000023", status: "Active", majorSubject: "Information Technology", minorSubject: "Cybersecurity", backlogs: 0, backlogCourses: "", enrollmentYear: 2022, cgpa: 7.7 },
  { id: 24, name: "Divya Sinha", email: "divya.sinha@college.edu", rollNumber: "IT2022024", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000024", status: "Active", majorSubject: "Information Technology", minorSubject: "Databases", backlogs: 0, backlogCourses: "", enrollmentYear: 2022, cgpa: 8.1 },
  { id: 25, name: "Naveen Kumar", email: "naveen.kumar@college.edu", rollNumber: "IT2022025", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000025", status: "Active", majorSubject: "Information Technology", minorSubject: null, backlogs: 1, backlogCourses: "IT303", enrollmentYear: 2022, cgpa: 7.0 },
  { id: 26, name: "Priyanka Rao", email: "priyanka.rao@college.edu", rollNumber: "IT2022026", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000026", status: "Active", majorSubject: "Information Technology", minorSubject: "Software Engineering", backlogs: 0, backlogCourses: "", enrollmentYear: 2022, cgpa: 8.2 },
  { id: 27, name: "Siddharth Bose", email: "siddharth.bose@college.edu", rollNumber: "IT2022027", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000027", status: "Active", majorSubject: "Information Technology", minorSubject: "Cloud Computing", backlogs: 0, backlogCourses: "", enrollmentYear: 2022, cgpa: 7.9 },
  { id: 28, name: "Kavita Paul", email: "kavita.paul@college.edu", rollNumber: "IT2022028", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000028", status: "Active", majorSubject: "Information Technology", minorSubject: "AI & ML", backlogs: 0, backlogCourses: "", enrollmentYear: 2022, cgpa: 8.6 },
  { id: 29, name: "Manish Yadav", email: "manish.yadav@college.edu", rollNumber: "IT2022029", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000029", status: "Active", majorSubject: "Information Technology", minorSubject: null, backlogs: 4, backlogCourses: "IT301,IT302,IT303,IT304", enrollmentYear: 2022, cgpa: 5.5 },
  { id: 30, name: "Shreya Nambiar", email: "shreya.nambiar@college.edu", rollNumber: "IT2022030", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000030", status: "Active", majorSubject: "Information Technology", minorSubject: "UI/UX", backlogs: 0, backlogCourses: "", enrollmentYear: 2022, cgpa: 8.3 },
  { id: 31, name: "Raghu R", email: "raghu.r@college.edu", rollNumber: "IT2022031", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000031", status: "Active", majorSubject: "Information Technology", minorSubject: "Networks", backlogs: 0, backlogCourses: "", enrollmentYear: 2022, cgpa: 7.3 },
  { id: 32, name: "Kriti S", email: "kriti.s@college.edu", rollNumber: "IT2022032", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000032", status: "Active", majorSubject: "Information Technology", minorSubject: null, backlogs: 0, backlogCourses: "", enrollmentYear: 2022, cgpa: 7.9 },
  { id: 33, name: "Ajay D", email: "ajay.d@college.edu", rollNumber: "IT2022033", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000033", status: "Active", majorSubject: "Information Technology", minorSubject: "Data Science", backlogs: 0, backlogCourses: "", enrollmentYear: 2022, cgpa: 8.0 },
  { id: 34, name: "Pallavi M", email: "pallavi.m@college.edu", rollNumber: "IT2022034", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000034", status: "Active", majorSubject: "Information Technology", minorSubject: "Databases", backlogs: 0, backlogCourses: "", enrollmentYear: 2022, cgpa: 8.1 },
  { id: 35, name: "Zaid Khan", email: "zaid.khan@college.edu", rollNumber: "IT2022035", department: "Information Technology", semester: "5", program: "B.Tech", phone: "+91 9000000035", status: "Active", majorSubject: "Information Technology", minorSubject: "Cybersecurity", backlogs: 1, backlogCourses: "CS403", enrollmentYear: 2022, cgpa: 7.2 }
])



  const [facultyData, setFacultyData] = useState([
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      email: "sarah.johnson@college.edu",
      employeeId: "FAC001",
      department: "Computer Science",
      designation: "Professor",
      phone: "+91 9876543220",
      expertise: "Machine Learning, Data Science",
      maxHours: "20",
      status: "Active"
    },
    {
      id: 2,
      name: "Prof. Rajesh Gupta",
      email: "rajesh.gupta@college.edu",
      employeeId: "FAC002",
      department: "Computer Science",
      designation: "Associate Professor",
      phone: "+91 9876543221",
      expertise: "Software Engineering, Web Development",
      maxHours: "18",
      status: "Active"
    }
  ]);

  const [roomsData, setRoomsData] = useState([
    {
      id: 1,
      name: "Room 101",
      type: "Classroom",
      capacity: "60",
      building: "Academic Block A",
      floor: "1st Floor",
      equipment: "Projector, Whiteboard, AC",
      status: "Available"
    },
    {
      id: 2,
      name: "Lab 201",
      type: "Laboratory",
      capacity: "30",
      building: "Academic Block B",
      floor: "2nd Floor",
      equipment: "Computers, Projector, AC",
      status: "Available"
    }
  ]);

  const [coursesData, setCoursesData] = useState([
    {
      id: 1,
      code: "CS301",
      name: "Data Structures and Algorithms",
      credits: "4",
      type: "Theory",
      department: "Computer Science",
      semester: "3",
      category: "Major",
      description: "Fundamental data structures and algorithmic techniques"
    },
    {
      id: 2,
      code: "CS302",
      name: "Database Management Systems",
      credits: "3",
      type: "Theory",
      department: "Computer Science",
      semester: "4",
      category: "Major",
      description: "Design and implementation of database systems"
    }
  ]);

  // Tab configuration
  const tabs = [
    { 
      id: 'students', 
      label: 'Students', 
      icon: 'Users', 
      count: studentsData?.length 
    },
    { 
      id: 'faculty', 
      label: 'Faculty', 
      icon: 'UserCheck', 
      count: facultyData?.length 
    },
    { 
      id: 'rooms', 
      label: 'Rooms', 
      icon: 'Building', 
      count: roomsData?.length 
    },
    { 
      id: 'courses', 
      label: 'Courses', 
      icon: 'BookOpen', 
      count: coursesData?.length 
    }
  ];

  // Column configurations for different data types
  const getColumns = (type) => {
    const columns = {
  students: [
  { key: 'name', label: 'Name' },
  { key: 'rollNumber', label: 'Roll Number' },
  { key: 'department', label: 'Department' },
  { key: 'semester', label: 'Semester' },
  { key: 'program', label: 'Program' },
  // { key: 'majorSubject', label: 'Major' },
  { 
    key: 'minorSubject',
    label: 'Minor',
    render: (value) => value ? value : '-'   // shows '-' if no minor
  },
  { 
    key: 'backlogs',
    label: 'Backlogs',
    render: (value, row) => {
      const num = Number(value ?? (Array.isArray(row?.backlogCourses) ? row.backlogCourses.length : 0));
      return (
        <span className={`px-2 py-1 text-xs rounded-full ${num > 0 ? 'bg-error/10 text-error' : 'bg-success/10 text-success'}`}>
          {num}
        </span>
      );
    }
  },
  { 
    key: 'status', 
    label: 'Status',
    render: (value) => (
      <span className={`px-2 py-1 text-xs rounded-full ${value === 'Active' ? 'bg-success/10 text-success' : 'bg-error/10 text-error'}`}>
        {value}
      </span>
    )
  }
],
      faculty: [
        { key: 'name', label: 'Name' },
        { key: 'employeeId', label: 'Employee ID' },
        { key: 'department', label: 'Department' },
        { key: 'designation', label: 'Designation' },
        { key: 'maxHours', label: 'Max Hours/Week' },
        { 
          key: 'status', 
          label: 'Status',
          render: (value) => (
            <span className={`px-2 py-1 text-xs rounded-full ${
              value === 'Active' ?'bg-success/10 text-success' :'bg-error/10 text-error'
            }`}>
              {value}
            </span>
          )
        }
      ],
      rooms: [
        { key: 'name', label: 'Room Name' },
        { key: 'type', label: 'Type' },
        { key: 'capacity', label: 'Capacity' },
        { key: 'building', label: 'Building' },
        { key: 'floor', label: 'Floor' },
        { 
          key: 'status', 
          label: 'Status',
          render: (value) => (
            <span className={`px-2 py-1 text-xs rounded-full ${
              value === 'Available' ?'bg-success/10 text-success' :'bg-warning/10 text-warning'
            }`}>
              {value}
            </span>
          )
        }
      ],
      courses: [
        { key: 'code', label: 'Course Code' },
        { key: 'name', label: 'Course Name' },
        { key: 'credits', label: 'Credits' },
        { key: 'type', label: 'Type' },
        { key: 'department', label: 'Department' },
        { key: 'category', label: 'NEP Category' }
      ]
    };
    return columns?.[type] || [];
  };

  // Get current data based on active tab
  const getCurrentData = () => {
    const dataMap = {
      students: studentsData,
      faculty: facultyData,
      rooms: roomsData,
      courses: coursesData
    };
    return dataMap?.[activeTab] || [];
  };

  // Handle file upload
  const handleFileUpload = async (file) => {
    setIsUploading(true);
    
    // Simulate file processing and validation
    setTimeout(() => {
      const mockValidationResults = {
        totalRecords: 150,
        validRecords: 142,
        invalidRecords: 8,
        errors: [
          { row: 5, message: "Invalid email format" },
          { row: 12, message: "Missing required field: Department" },
          { row: 23, message: "Duplicate roll number" },
          { row: 34, message: "Invalid phone number format" },
          { row: 45, message: "Semester value out of range" }
        ],
        warnings: [
          { row: 8, message: "Phone number format inconsistent" },
          { row: 15, message: "Department name case mismatch" }
        ]
      };
      
      setValidationResults(mockValidationResults);
      setIsUploading(false);
    }, 3000);
  };

  // Handle record operations
  const handleAddRecord = () => {
    setEditingRecord(null);
    setShowAddModal(true);
  };

  const handleEditRecord = (record) => {
    setEditingRecord(record);
    setShowAddModal(true);
  };

  const handleDeleteRecord = (record) => {
    if (window.confirm(`Are you sure you want to delete ${record?.name}?`)) {
      const setterMap = {
        students: setStudentsData,
        faculty: setFacultyData,
        rooms: setRoomsData,
        courses: setCoursesData
      };
      
      const setter = setterMap?.[activeTab];
      if (setter) {
        setter(prev => prev?.filter(item => item?.id !== record?.id));
      }
    }
  };

  const handleSaveRecord = async (formData) => {
    const setterMap = {
      students: setStudentsData,
      faculty: setFacultyData,
      rooms: setRoomsData,
      courses: setCoursesData
    };
    
    const setter = setterMap?.[activeTab];
    if (!setter) return;

    if (editingRecord) {
      // Update existing record
      setter(prev => prev?.map(item => 
        item?.id === editingRecord?.id ? { ...formData, id: editingRecord?.id } : item
      ));
    } else {
      // Add new record
      const newId = Math.max(...getCurrentData()?.map(item => item?.id)) + 1;
      setter(prev => [...prev, { ...formData, id: newId }]);
    }
  };

  const handleBulkAction = (action, selectedIds) => {
    if (action === 'delete') {
      if (window.confirm(`Are you sure you want to delete ${selectedIds?.length} records?`)) {
        const setterMap = {
          students: setStudentsData,
          faculty: setFacultyData,
          rooms: setRoomsData,
          courses: setCoursesData
        };
        
        const setter = setterMap?.[activeTab];
        if (setter) {
          setter(prev => prev?.filter(item => !selectedIds?.includes(item?.id)));
        }
      }
    } else if (action === 'export') {
      // Simulate export functionality
      alert(`Exporting ${selectedIds?.length} records...`);
    }
  };

  const handleValidationProceed = () => {
    // Simulate importing valid records
    alert(`Successfully imported ${validationResults?.validRecords} records!`);
    setValidationResults(null);
    
    // Refresh data (in real app, this would fetch from server)
    // For demo, we'll just close the validation results
  };

  const handleDownloadErrors = () => {
    // Simulate downloading error report
    alert('Downloading error report...');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* <Header 
        onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
        isMenuOpen={sidebarOpen}
      />
       */}
      <Sidebar 
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      <main className={`pt-16 transition-all duration-300 ${
        sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-60'
      }`}>
        <div className="p-6">
          {/* Page Header */}
          <div className="mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Data Management</h1>
                <p className="text-muted-foreground mt-1">
                  Manage student, faculty, room, and course data with bulk upload capabilities
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  iconName="Download"
                  iconPosition="left"
                >
                  Export Data
                </Button>
                <Button
                  onClick={handleAddRecord}
                  iconName="Plus"
                  iconPosition="left"
                >
                  Add Record
                </Button>
              </div>
            </div>
          </div>

          {/* Data Type Tabs */}
          <DataTypeTab
            activeTab={activeTab}
            onTabChange={setActiveTab}
            tabs={tabs}
          />

          <div className="mt-6 space-y-6">
            {/* Upload Section */}
            <UploadSection
              onFileUpload={handleFileUpload}
              isUploading={isUploading}
            />

            {/* Validation Results */}
            {validationResults && (
              <ValidationResults
                results={validationResults}
                onClose={() => setValidationResults(null)}
                onProceed={handleValidationProceed}
                onDownloadErrors={handleDownloadErrors}
              />
            )}

            {/* Data Table */}
            <DataTable
              data={getCurrentData()}
              columns={getColumns(activeTab)}
              onEdit={handleEditRecord}
              onDelete={handleDeleteRecord}
              onBulkAction={handleBulkAction}
            />
          </div>
        </div>
      </main>

      {/* Add/Edit Record Modal */}
      <AddRecordModal
        isOpen={showAddModal}
        onClose={() => {
          setShowAddModal(false);
          setEditingRecord(null);
        }}
        onSave={handleSaveRecord}
        recordType={activeTab}
        editData={editingRecord}
      />
    </div>
  );
};

export default DataManagement;