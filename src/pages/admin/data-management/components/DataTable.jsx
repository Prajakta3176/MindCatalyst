import React, { useState, useMemo } from 'react';
import Button from '../../../../components/ui/Button';
import Input from '../../../../components/ui/Input';
import { Checkbox } from '../../../../components/ui/Checkbox';
import Icon from '../../../../components/AppIcon';

const DataTable = ({ 
  data = [], 
  columns = [], 
  onEdit, 
  onDelete, 
  onBulkAction,
  searchable = true,
  selectable = true,
  recordType = null // pass "students" or leave null (auto-detect)
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRows, setSelectedRows] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // --- FILTER STATES (student-specific) ---
  const [semFilter, setSemFilter] = useState('all');
  const [minorFilter, setMinorFilter] = useState('all');
  const [onlyBacklogs, setOnlyBacklogs] = useState(false);

  // Auto-detect if data looks like students
  const isStudents = useMemo(() => {
    if (recordType === 'students') return true;
    const sample = data?.[0] || {};
    return ('semester' in sample) || ('minorSubject' in sample) || ('backlogs' in sample);
  }, [recordType, data]);

  // derive unique semesters & minors for filter dropdowns
  const semesterOptions = useMemo(() => {
    const s = new Set();
    data?.forEach(d => { if (d?.semester != null) s.add(String(d.semester)); });
    return ['all', ...Array.from(s).sort((a,b)=>a.localeCompare(b))];
  }, [data]);

  const minorOptions = useMemo(() => {
    const s = new Set();
    data?.forEach(d => { if (d?.minorSubject) s.add(d.minorSubject); });
    return ['all', ...Array.from(s).sort()];
  }, [data]);

  // --- Apply filters first, then search, then sort, then paginate ---
  const filteredData = useMemo(() => {
    let arr = Array.isArray(data) ? [...data] : [];

    // student filters
    if (isStudents) {
      if (semFilter && semFilter !== 'all') {
        arr = arr.filter(item => String(item?.semester) === String(semFilter));
      }
      if (minorFilter && minorFilter !== 'all') {
        arr = arr.filter(item => (item?.minorSubject || '').toLowerCase() === String(minorFilter).toLowerCase());
      }
      if (onlyBacklogs) {
        arr = arr.filter(item => Number(item?.backlogs) > 0 || (Array.isArray(item?.backlogCourses) && item.backlogCourses.length > 0));
      }
    }

    // search
    if (searchable && searchTerm?.trim()) {
      const q = searchTerm.toLowerCase();
      arr = arr.filter(item =>
        Object.values(item || {}).some(value =>
          String(value ?? '').toLowerCase().includes(q)
        )
      );
    }

    return arr;
  }, [data, isStudents, semFilter, minorFilter, onlyBacklogs, searchTerm, searchable]);

  // Sort data
  const sortedData = useMemo(() => {
    const arr = [...filteredData];
    if (!sortConfig?.key) return arr;
    arr.sort((a, b) => {
      const aValue = a?.[sortConfig?.key];
      const bValue = b?.[sortConfig?.key];
      if (aValue == null && bValue == null) return 0;
      if (aValue == null) return sortConfig.direction === 'asc' ? -1 : 1;
      if (bValue == null) return sortConfig.direction === 'asc' ? 1 : -1;
      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
      }
      const aStr = String(aValue).toLowerCase();
      const bStr = String(bValue).toLowerCase();
      if (aStr < bStr) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aStr > bStr) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
    return arr;
  }, [filteredData, sortConfig]);

  // Paginate
  const totalPages = Math.ceil(sortedData?.length / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = sortedData?.slice(startIndex, startIndex + itemsPerPage);

  const handleSort = (key) => {
    setSortConfig({
      key,
      direction: sortConfig?.key === key && sortConfig?.direction === 'asc' ? 'desc' : 'asc'
    });
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedRows(paginatedData?.map(item => item?.id));
    } else {
      setSelectedRows([]);
    }
  };

  const handleSelectRow = (id, checked) => {
    if (checked) {
      setSelectedRows(prev => [...prev, id]);
    } else {
      setSelectedRows(prev => prev?.filter(rowId => rowId !== id));
    }
  };

  const handleBulkAction = (action) => {
    onBulkAction?.(action, selectedRows);
    setSelectedRows([]);
  };

  const resetFilters = () => {
    setSemFilter('all');
    setMinorFilter('all');
    setOnlyBacklogs(false);
    setSearchTerm('');
    setCurrentPage(1);
  };

  // If filters change, reset to page 1
  React.useEffect(() => setCurrentPage(1), [semFilter, minorFilter, onlyBacklogs, searchTerm]);

  return (
    <div className="bg-card border border-border rounded-lg">
      {/* Table Header */}
      <div className="p-4 border-b border-border">
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start">
          {/* Left: Search + Filters */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full">
            {searchable && (
              <div className="flex-1 max-w-md">
                <Input
                  type="search"
                  placeholder="Search records..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e?.target?.value)}
                  className="w-full"
                />
              </div>
            )}

            {/* Student-specific filters */}
            {isStudents && (
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={semFilter}
                  onChange={(e) => setSemFilter(e.target.value)}
                  className="border rounded px-2 py-1 text-sm"
                >
                  {semesterOptions.map(s => <option key={s} value={s}>{s === 'all' ? 'All Semesters' : `Sem ${s}`}</option>)}
                </select>

                <select
                  value={minorFilter}
                  onChange={(e) => setMinorFilter(e.target.value)}
                  className="border rounded px-2 py-1 text-sm"
                >
                  {minorOptions.map(m => <option key={m} value={m}>{m === 'all' ? 'All Minors' : m}</option>)}
                </select>

                <label className="flex items-center gap-2 text-sm">
                  <Checkbox checked={onlyBacklogs} onChange={(e) => setOnlyBacklogs(e.target.checked)} />
                  Only Backlogs
                </label>

                <Button variant="ghost" size="sm" onClick={resetFilters}>Reset</Button>
              </div>
            )}
          </div>

          {/* Right: Bulk Actions */}
          {selectable && selectedRows?.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                {selectedRows?.length} selected
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleBulkAction('delete')}
                iconName="Trash2"
                iconPosition="left"
              >
                Delete
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleBulkAction('export')}
                iconName="Download"
                iconPosition="left"
              >
                Export
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              {selectable && (
                <th className="w-12 p-4">
                  <Checkbox
                    checked={selectedRows?.length === paginatedData?.length && paginatedData?.length > 0}
                    onChange={(e) => handleSelectAll(e?.target?.checked)}
                  />
                </th>
              )}
              {columns?.map((column) => (
                <th
                  key={column?.key}
                  className="text-left p-4 text-sm font-medium text-foreground"
                >
                  <button
                    onClick={() => handleSort(column?.key)}
                    className="flex items-center gap-2 hover:text-primary transition-colors"
                  >
                    {column?.label}
                    {sortConfig?.key === column?.key && (
                      <Icon
                        name={sortConfig?.direction === 'asc' ? 'ChevronUp' : 'ChevronDown'}
                        size={16}
                      />
                    )}
                  </button>
                </th>
              ))}
              <th className="w-32 p-4 text-sm font-medium text-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData?.map((item, index) => (
              <tr
                key={item?.id}
                className={`border-t border-border hover:bg-muted/30 transition-colors ${selectedRows?.includes(item?.id) ? 'bg-primary/5' : ''}`}
              >
                {selectable && (
                  <td className="p-4">
                    <Checkbox
                      checked={selectedRows?.includes(item?.id)}
                      onChange={(e) => handleSelectRow(item?.id, e?.target?.checked)}
                    />
                  </td>
                )}
                {columns?.map((column) => (
                  <td key={column?.key} className="p-4 text-sm text-foreground">
                    {column?.render ? column?.render(item?.[column?.key], item) : item?.[column?.key]}
                  </td>
                ))}
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" onClick={() => onEdit?.(item)} className="h-8 w-8">
                      <Icon name="Edit2" size={16} />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => onDelete?.(item)} className="h-8 w-8 text-error hover:text-error">
                      <Icon name="Trash2" size={16} />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {paginatedData?.length === 0 && (
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Database" size={24} className="text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">No data found</h3>
            <p className="text-muted-foreground">
              {searchTerm ? 'No records match your search criteria.' : 'No records available.'}
            </p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="p-4 border-t border-border flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, sortedData?.length)} of {sortedData?.length} entries
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1} iconName="ChevronLeft" />
            <span className="text-sm text-foreground px-3 py-1">{currentPage} of {totalPages}</span>
            <Button variant="outline" size="sm" onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages} iconName="ChevronRight" />
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;
