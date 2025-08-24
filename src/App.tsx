import React, { useState } from 'react';
import { EmployeeWorkData, AnalysisResult } from './types';
import { analyzeCollaborations } from './utils/collaborationAnalyzer';
import EmployeeWorkRecordsUploader from './components/EmployeeWorkRecordsUploader';
import EmployeeWorkRecordsTable from './components/EmployeeWorkRecordsTable';
import EmployeeWorkRecordsCollaborationResults from './components/EmployeeWorkRecordsCollaborationResults';
import './styles/main.scss';

const App: React.FC = () => {
  const [employeeWorkData, setEmployeeWorkData] = useState<EmployeeWorkData[]>([])
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)

  const handleFileProcessed = (processedEmployeeWorkData: EmployeeWorkData[]) => {
    setEmployeeWorkData(processedEmployeeWorkData)
    
    const result = analyzeCollaborations(processedEmployeeWorkData);
    setAnalysisResult(result)
  }

  const handleReset = () => {
    setEmployeeWorkData([])
    setAnalysisResult(null)
  }

  return (
    <div className="container">
      <div className="app-header">
        <div className="header-content">
          <h1>Employee Collaboration Analyzer</h1>
        </div>
      </div>

      <div className="main-content">
        <div className="upload-section">
          <div className="card upload-card">
            <EmployeeWorkRecordsUploader onFileProcessed={handleFileProcessed} onReset={handleReset} />
          </div>
        </div>

        <div className="data-results-section">
          <div className="card data-card">
            <EmployeeWorkRecordsTable employeeWorkData={employeeWorkData} />
          </div>

          {analysisResult ? (
            <div className="card results-card">
              <EmployeeWorkRecordsCollaborationResults analysisResult={analysisResult} />
            </div>
          ) : null}
        </div>
      </div>
    </div>
    
  );
}

export default App
