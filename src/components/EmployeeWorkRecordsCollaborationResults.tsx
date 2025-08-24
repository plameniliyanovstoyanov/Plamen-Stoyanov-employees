import React from 'react';
import { AnalysisResult } from '../types';
import '../styles/components/EmployeeWorkRecordsCollaborationResults.scss';

interface CollaborationResultsProps {
  analysisResult: AnalysisResult;
}

const CollaborationResults: React.FC<CollaborationResultsProps> = ({analysisResult}) => {
  if (!analysisResult) {
    return null
  }

  const {longestCollaborationPair} = analysisResult

  return (
    <div className="collaboration-results">
      <div className="collaboration-results__header">
        <h3>Analysis Results</h3>
      </div>

      {longestCollaborationPair ? (
        <div className="collaboration-results__main">
          <div className="result-card result-card--primary">
            <div className="result-card__header">
              <h4>Longest Collaboration Pair</h4>
              <div className="result-card__badge">
                  <span>
              {`Total days of collaboration: ${longestCollaborationPair.totalDaysWorked}`}
                 </span>
              </div>
            </div>
            
            <div className="result-card__content">
              <div className="employee-pair">
                <span className="employee-id">Employee ID {longestCollaborationPair.employee1Id}</span>
                <span className="separator">+</span>
                <span className="employee-id">Employee ID {longestCollaborationPair.employee2Id}</span>
              </div>
              
              <div className="projects-list">
                <h5> Collaboration projects of the pair: </h5>

                <div className="projects-grid">
                  {longestCollaborationPair.projects.map((project, index) => (
                    <div key={index} className="project-item">
                      <div className="project-header">
                        <span className="project-id">Project ID {project.projectId}</span>
                        <span className="project-days">{project.daysWorked} days</span>
                      </div>
                      <div className="project-dates">
                        From: <strong>{project.dateFrom}</strong> To: <strong>{project.dateTo}</strong>
                      </div>
                    </div>
                  ))}

                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="no-results">
          <h4>No Collaboration Found</h4>
          <p>No employee pairs found working on the same projects during overlapping periods.</p>
        </div>
      )}

      
    </div>
  )
};

export default CollaborationResults
