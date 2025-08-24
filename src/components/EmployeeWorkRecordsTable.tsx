import React, { useState, useEffect, useRef } from 'react';
import { EmployeeWorkData } from '../types';
import { calculateDaysWorked } from '../utils/dateUtils';
import '../styles/components/EmployeeWorkRecordsTable.scss';

interface DataTableProps {
  employeeWorkData: EmployeeWorkData[]
}

const DataTable: React.FC<DataTableProps> = ({ employeeWorkData }) => {
  const [visibleRecords, setVisibleRecords] = useState<EmployeeWorkData[]>([])
  const [displayCount, setDisplayCount] = useState(50)
  const [isLoading, setIsLoading] = useState(false)
  const [showAll, setShowAll] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const ITEMS_PER_PAGE = 50
  const MAX_HEIGHT = 600
  useEffect(() => {
    const dataToShow = employeeWorkData.length > 0 ? employeeWorkData : [];
    if (showAll) {
      setVisibleRecords(dataToShow)
    } else {
      setVisibleRecords(dataToShow.slice(0, displayCount))
    }
  }, [employeeWorkData, displayCount, showAll]);

  // logic for loading more data when display count is changed
  const loadMore = () => {
    const dataToShow = employeeWorkData.length > 0 ? employeeWorkData : [];
    if (displayCount >= dataToShow.length) return
    
    setIsLoading(true)

    setTimeout(() => {
      setDisplayCount(prev => Math.min(prev + ITEMS_PER_PAGE, dataToShow.length))
      setIsLoading(false)
    }, 100)

  };

  // logic for loading more data when scrolling
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (showAll) return // don't load more if all are shown
    
    const dataToShow = employeeWorkData.length > 0 ? employeeWorkData : []
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget
    if (scrollHeight - scrollTop <= clientHeight + 50 && !isLoading && displayCount < dataToShow.length) {
      loadMore()
    }
  };

  const handleShowAll = () => {
    setShowAll(true)

    const dataToShow = employeeWorkData.length > 0 ? employeeWorkData : []
    setDisplayCount(dataToShow.length)
  };

  // Always show the table with either real data or dummy data

  return (
    <div className="data-table">
      <div className="data-table__header">
        <div className="data-table__title">
          <h3>Data Overview</h3>
          <span className="data-table__count">
            {visibleRecords.length} of {employeeWorkData.length > 0 ? employeeWorkData.length : []} records
          </span>
        </div>
        
        <div className="data-table__controls">
          <select 
            value={showAll ? 'all' : displayCount.toString()}
            onChange={(e) => {
              if (e.target.value === 'all') {
                handleShowAll()
              } else {
                setDisplayCount(parseInt(e.target.value));
                setShowAll(false)
              }
            }}
            className="data-table__select"
          >
            <option value="25">Show 25</option>
            <option value="50">Show 50</option>
            <option value="100">Show 100</option>
            <option value="all">Show All</option>
          </select>
        </div>
      </div>
      
      <div 
        className="data-table__container"
        ref={containerRef}
        onScroll={handleScroll}
        style={{ maxHeight: MAX_HEIGHT }}
      >
        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th> Employee ID</th>
              <th> Project ID</th>
              <th> Date From</th>
              <th> Date To</th>
              <th> Days Worked</th>
            </tr>
          </thead>
          <tbody>
            {visibleRecords.map((record, index) => (
              <tr key={index} className={index % 2 === 0 ? 'even' : 'odd'}>
                <td className="row-number">{index + 1}</td>
                <td className="employee-id">{record.employeeId}</td>
                <td className="project-id">{record.projectId}</td>
                <td className="date-from">{record.dateFrom}</td>
                <td className="date-to">{record.dateTo}</td>
                <td className="days-worked">{calculateDaysWorked(record.dateFrom, record.dateTo)} days</td>
              </tr>
            ))}
          </tbody>
        </table>
        
      </div>
    </div>
  )
}

export default DataTable;
