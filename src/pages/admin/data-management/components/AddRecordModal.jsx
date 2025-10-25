import React, { useState, useEffect } from 'react';
import Button from '../../../../components/ui/Button';
import Input from '../../../../components/ui/Input';
import Select from '../../../../components/ui/Select';
import Icon from '../../../../components/AppIcon';

const minorCatalog = {
  Mathematics: ['MA301 - Linear Algebra', 'MA302 - Discrete Mathematics'],
  'Data Science': ['DS401 - Intro to Data Science', 'DS402 - Statistical Methods'],
  'AI & ML': ['AI402 - Machine Learning', 'AI403 - Deep Learning Basics'],
  Cybersecurity: ['CS403 - Network Security', 'CS404 - Cryptography'],
  'Cloud Computing': ['CC405 - Cloud Fundamentals', 'CC406 - DevOps Basics'],
  'UI/UX': ['UX406 - Design Principles', 'UX407 - Interaction Design'],
  Networks: ['NW407 - Computer Networks', 'NW408 - Advanced Routing'],
  Databases: ['DB408 - Database Systems', 'DB409 - Advanced SQL'],
  'Software Engineering': ['SE409 - Software Engineering', 'SE410 - Software Testing']
};

const minorOptionsList = [
  { value: '', label: 'None' },
  ...Object.keys(minorCatalog).map(k => ({ value: k, label: k }))
];

const getDefaultFormData = (type) => {
  const defaults = {
    students: {
      name: '',
      email: '',
      rollNumber: '',
      department: '',
      semester: '',
      program: '',
      phone: '',
      status: 'Active',
      majorSubject: '',
      minorSubject: '',       // new
      backlogCourses: '',     // comma-separated string, e.g. "IT302,IT304"
      backlogs: 0,            // number
      enrollmentYear: '',
      cgpa: ''
    },
    faculty: {
      name: '',
      email: '',
      employeeId: '',
      department: '',
      designation: '',
      phone: '',
      expertise: '',
      maxHours: '',
      status: 'Active'
    },
    rooms: {
      name: '',
      type: '',
      capacity: '',
      building: '',
      floor: '',
      equipment: '',
      status: 'Available'
    },
    courses: {
      code: '',
      name: '',
      credits: '',
      type: '',
      department: '',
      semester: '',
      category: '',
      description: ''
    }
  };
  return defaults?.[type] || {};
};

const getFormFields = (type) => {
  const fields = {
    students: [
      { key: 'name', label: 'Full Name', type: 'text', required: true },
      { key: 'email', label: 'Email Address', type: 'email', required: true },
      { key: 'rollNumber', label: 'Roll Number', type: 'text', required: true },
      { 
        key: 'department', 
        label: 'Department', 
        type: 'select', 
        required: true,
        options: [
          { value: 'Information Technology', label: 'Information Technology' },
          { value: 'Computer Science', label: 'Computer Science' },
          { value: 'Electronics & Communication', label: 'Electronics & Communication' },
          { value: 'Mechanical Engineering', label: 'Mechanical Engineering' }
        ]
      },
      { 
        key: 'semester', 
        label: 'Semester', 
        type: 'select', 
        required: true,
        options: Array.from({length: 8}, (_, i) => ({ value: (i + 1)?.toString(), label: `Semester ${i + 1}` }))
      },
      { 
        key: 'program', 
        label: 'Program', 
        type: 'select', 
        required: true,
        options: [
          { value: 'B.Tech', label: 'B.Tech' },
          { value: 'M.Tech', label: 'M.Tech' }
        ]
      },
      { key: 'phone', label: 'Phone Number', type: 'tel', required: false },
      { key: 'majorSubject', label: 'Major Subject', type: 'text', required: true },

      // Minor + Backlog controls
      { 
        key: 'minorSubject',
        label: 'Minor (Degree)',
        type: 'select',
        required: false,
        options: minorOptionsList
      },
      {
        key: 'backlogCourses',
        label: 'Backlog Courses (comma separated codes)',
        type: 'text',
        required: false,
        placeholder: 'e.g. IT302,IT304'
      },
      {
        key: 'backlogs',
        label: 'Number of Backlogs',
        type: 'number',
        required: false
      },

      { key: 'enrollmentYear', label: 'Enrollment Year', type: 'number', required: false },
      { key: 'cgpa', label: 'CGPA', type: 'number', required: false }
    ],
    faculty: [
      { key: 'name', label: 'Full Name', type: 'text', required: true },
      { key: 'email', label: 'Email Address', type: 'email', required: true },
      { key: 'employeeId', label: 'Employee ID', type: 'text', required: true },
      { 
        key: 'department', 
        label: 'Department', 
        type: 'select', 
        required: true,
        options: [
          { value: 'cse', label: 'Computer Science' },
          { value: 'ece', label: 'Electronics & Communication' },
          { value: 'me', label: 'Mechanical Engineering' },
          { value: 'ce', label: 'Civil Engineering' },
          { value: 'ee', label: 'Electrical Engineering' }
        ]
      },
      { 
        key: 'designation', 
        label: 'Designation', 
        type: 'select', 
        required: true,
        options: [
          { value: 'professor', label: 'Professor' },
          { value: 'associate_professor', label: 'Associate Professor' },
          { value: 'assistant_professor', label: 'Assistant Professor' },
          { value: 'lecturer', label: 'Lecturer' }
        ]
      },
      { key: 'phone', label: 'Phone Number', type: 'tel', required: false },
      { key: 'expertise', label: 'Area of Expertise', type: 'text', required: false },
      { key: 'maxHours', label: 'Max Hours per Week', type: 'number', required: true }
    ],
    rooms: [
      { key: 'name', label: 'Room Name/Number', type: 'text', required: true },
      { 
        key: 'type', 
        label: 'Room Type', 
        type: 'select', 
        required: true,
        options: [
          { value: 'classroom', label: 'Classroom' },
          { value: 'laboratory', label: 'Laboratory' },
          { value: 'seminar_hall', label: 'Seminar Hall' },
          { value: 'auditorium', label: 'Auditorium' },
          { value: 'library', label: 'Library' }
        ]
      },
      { key: 'capacity', label: 'Seating Capacity', type: 'number', required: true },
      { key: 'building', label: 'Building', type: 'text', required: true },
      { key: 'floor', label: 'Floor', type: 'text', required: false },
      { key: 'equipment', label: 'Available Equipment', type: 'text', required: false }
    ],
    courses: [
      { key: 'code', label: 'Course Code', type: 'text', required: true },
      { key: 'name', label: 'Course Name', type: 'text', required: true },
      { key: 'credits', label: 'Credit Hours', type: 'number', required: true },
      { 
        key: 'type', 
        label: 'Course Type', 
        type: 'select', 
        required: true,
        options: [
          { value: 'theory', label: 'Theory' },
          { value: 'practical', label: 'Practical' },
          { value: 'project', label: 'Project' }
        ]
      },
      { 
        key: 'department', 
        label: 'Department', 
        type: 'select', 
        required: true,
        options: [
          { value: 'cse', label: 'Computer Science' },
          { value: 'ece', label: 'Electronics & Communication' },
          { value: 'me', label: 'Mechanical Engineering' },
          { value: 'ce', label: 'Civil Engineering' },
          { value: 'ee', label: 'Electrical Engineering' }
        ]
      },
      { 
        key: 'semester', 
        label: 'Semester', 
        type: 'select', 
        required: true,
        options: Array.from({length: 8}, (_, i) => ({ value: (i + 1)?.toString(), label: `Semester ${i + 1}` }))
      },
      { 
        key: 'category', 
        label: 'NEP Category', 
        type: 'select', 
        required: true,
        options: [
          { value: 'major', label: 'Major' },
          { value: 'minor', label: 'Minor' },
          { value: 'ability_enhancement', label: 'Ability Enhancement' },
          { value: 'skill', label: 'Skill Enhancement' },
          { value: 'value_added', label: 'Value Added' }
        ]
      },
      { key: 'description', label: 'Description', type: 'text', required: false }
    ]
  };
  return fields?.[type] || [];
};

const AddRecordModal = ({ 
  isOpen, 
  onClose, 
  onSave, 
  recordType, 
  editData = null 
}) => {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const defaults = getDefaultFormData(recordType);

    if (editData) {
      // Normalize editData into the same shape as defaults
      const normalized = { ...defaults, ...editData };

      // backlogCourses: if array -> comma string, if string keep, if missing set ''
      if (Array.isArray(editData.backlogCourses)) {
        normalized.backlogCourses = editData.backlogCourses.join(',');
      } else if (typeof editData.backlogCourses === 'string') {
        normalized.backlogCourses = editData.backlogCourses;
      } else {
        normalized.backlogCourses = editData.backlogCourses ?? '';
      }

      // ensure backlogs is a number (prefer explicit editData.backlogs, else count backlogCourses)
      normalized.backlogs = Number(editData.backlogs ?? (normalized.backlogCourses ? normalized.backlogCourses.split(',').filter(Boolean).length : 0)) || 0;

      // ensure status capitalization consistent
      if (typeof normalized.status === 'string') {
        normalized.status = normalized.status.charAt(0).toUpperCase() + normalized.status.slice(1);
      }

      setFormData(normalized);
    } else {
      setFormData(defaults);
    }
    setErrors({});
  }, [editData, recordType, isOpen]);

  const validateForm = () => {
    const newErrors = {};
    const fields = getFormFields(recordType);
    
    fields?.forEach(field => {
      // treat 0 as valid value for number fields
      const val = formData?.[field?.key];
      if (field?.required) {
        if (val === undefined || val === null || val === '') {
          newErrors[field.key] = `${field?.label} is required`;
        }
      }
      
      if (field?.type === 'email' && formData?.[field?.key]) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex?.test(formData?.[field?.key])) {
          newErrors[field.key] = 'Please enter a valid email address';
        }
      }
      
      if (field?.type === 'number' && formData?.[field?.key] !== '' && formData?.[field?.key] != null) {
        if (isNaN(formData?.[field?.key])) {
          newErrors[field.key] = 'Please enter a valid number';
        }
        if (field.key === 'backlogs' && Number(formData?.[field?.key]) < 0) {
          newErrors[field.key] = 'Backlogs cannot be negative';
        }
      }
    });

    // Validate backlogCourses format if present
    if (formData?.backlogCourses) {
      const parsed = String(formData.backlogCourses).split(',').map(s => s.trim()).filter(Boolean);
      const invalid = parsed.some(code => !/^[A-Za-z0-9_-]+$/.test(code));
      if (invalid) newErrors.backlogCourses = 'Enter course codes separated by commas (e.g. IT302,IT304)';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleInputChange = (key, value) => {
    // If backlogCourses updated, auto-set backlogs count
    if (key === 'backlogCourses') {
      const parsed = String(value || '').split(',').map(s => s.trim()).filter(Boolean);
      setFormData(prev => ({ ...prev, backlogCourses: value, backlogs: parsed.length }));
      if (errors?.backlogCourses) setErrors(prev => ({ ...prev, backlogCourses: '' }));
      if (errors?.backlogs) setErrors(prev => ({ ...prev, backlogs: '' }));
      return;
    }

    // convert numeric-ish fields to numbers (but allow empty string)
    let finalValue = value;
    if (['backlogs', 'enrollmentYear', 'cgpa'].includes(key)) {
      finalValue = value === '' ? '' : Number(value);
    }

    setFormData(prev => ({ ...prev, [key]: finalValue }));

    // clear errors for that key
    if (errors?.[key]) {
      setErrors(prev => ({ ...prev, [key]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);
    try {
      // Normalize payload: ensure backlogs is number and backlogCourses as array
      const payload = {
        ...formData,
        backlogs: Number(formData.backlogs || 0),
        backlogCourses: String(formData.backlogCourses || '')
          .split(',')
          .map(s => s.trim())
          .filter(Boolean)
      };
      await onSave(payload);
      onClose();
    } catch (error) {
      console.error('Error saving record:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  const fields = getFormFields(recordType);
  const selectedMinor = formData?.minorSubject;
  const suggestedMinorSubjects = selectedMinor ? (minorCatalog[selectedMinor] || []) : [];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card border border-border rounded-lg w-full max-w-2xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground">
            {editData ? 'Edit' : 'Add'} {recordType?.charAt(0)?.toUpperCase() + (recordType?.slice(1) || '')}
          </h2>
          <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
            <Icon name="X" size={16} />
          </Button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="overflow-y-auto max-h-[calc(90vh-140px)]">
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {fields?.map((field) => (
                <div key={field?.key} className={field?.key === 'description' ? 'md:col-span-2' : ''}>
                  {field?.type === 'select' ? (
                    <Select
                      label={field?.label}
                      required={field?.required}
                      options={field?.options}
                      value={formData?.[field?.key] ?? ''}
                      onChange={(value) => handleInputChange(field?.key, value)}
                      error={errors?.[field?.key]}
                    />
                  ) : (
                    <Input
                      label={field?.label}
                      placeholder={field?.placeholder}
                      type={field?.type}
                      required={field?.required}
                      value={formData?.[field?.key] ?? ''}
                      onChange={(e) => handleInputChange(field?.key, e?.target?.value)}
                      error={errors?.[field?.key]}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Minor subjects preview */}
            {selectedMinor && (
              <div className="p-3 border rounded bg-muted/20">
                <div className="text-sm font-medium mb-2">Suggested subjects for <span className="font-semibold">{selectedMinor}</span>:</div>
                {suggestedMinorSubjects.length > 0 ? (
                  <ul className="list-disc ml-5 text-sm">
                    {suggestedMinorSubjects.map((s, i) => <li key={i}>{s}</li>)}
                  </ul>
                ) : (
                  <div className="text-sm text-muted-foreground">No suggestions available.</div>
                )}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 p-6 border-t border-border bg-muted/30">
            <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" loading={isSubmitting} iconName="Save" iconPosition="left">
              {editData ? 'Update' : 'Save'} Record
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddRecordModal;
