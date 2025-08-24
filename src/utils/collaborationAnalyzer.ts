import { EmployeeWorkData, CollaborationPair, ProjectCollaboration, AnalysisResult } from '../types';
import { calcOverlapingDays } from './dateUtils';

export const analyzeCollaborations = (employeeWorkData: EmployeeWorkData[]): AnalysisResult => {
  const collaborationMap = new Map<string, CollaborationPair>()
  
  // Find all employee pairs that worked on the same project
  // Iterate over all - should be O(n*n) but it will be slow for large files maybe grouping by project and then iterating over the groups or some other splitting optimization / segment tree

  for (let i = 0; i < employeeWorkData.length; i++) {
    for (let j = i + 1; j < employeeWorkData.length; j++) {
      console.log(employeeWorkData)
      const currentData = employeeWorkData[i]
      const compareData = employeeWorkData[j]
      
          // Check if they worked on the same project
          if (currentData.projectId === compareData.projectId) {

         const dateFrom1 = new Date(currentData.dateFrom)
         const dateTo1 = new Date(currentData.dateTo)

         const dateFrom2 = new Date(compareData.dateFrom)
         const dateTo2 = new Date(compareData.dateTo)
        
        // Calculate overlap days
        const overlapDays = calcOverlapingDays(dateFrom1, dateTo1, dateFrom2, dateTo2);
        
          if (overlapDays > 0) {
          // Createa pair by using the unique id of the employees as a key
          const emp1Id = currentData.employeeId
          const emp2Id = compareData.employeeId

          // Save sorted pair (emp1Id-emp2Id) to avoid duplicates like 143-218 and 218-143
          const currentPair = emp1Id < emp2Id ? `${emp1Id}-${emp2Id}` : `${emp2Id}-${emp1Id}`

          // Check if pair already exists
          let pair = collaborationMap.get(currentPair)
          if (!pair) {

            // Create pair
            pair = {
              employee1Id: emp1Id < emp2Id ? emp1Id : emp2Id,
              employee2Id: emp1Id < emp2Id ? emp2Id : emp1Id,
              totalDaysWorked: 0,
              projects: []
            };

            // Add pair to map
            collaborationMap.set(currentPair, pair);

          }
          
          // Add project collaboration
            const projectCollaboration: ProjectCollaboration = {
             projectId: currentData.projectId,
             daysWorked: overlapDays,
             dateFrom: new Date(Math.max(dateFrom1.getTime(), dateFrom2.getTime())).toISOString().split('T')[0],
             dateTo: new Date(Math.min(dateTo1.getTime(), dateTo2.getTime())).toISOString().split('T')[0]
           };
          
          // Check if project already exists in pair
          const existingProjectIndex = pair.projects.findIndex(p => p.projectId === currentData.projectId)
          if (existingProjectIndex >= 0) {
            // Add days to existing project
            pair.projects[existingProjectIndex].daysWorked += overlapDays
          } else {
            // Add new project
            pair.projects.push(projectCollaboration)
          }
          
          // Update total days
          pair.totalDaysWorked += overlapDays
        }
      }
    }

  }
  
  // Convert map to array so we can sort it to have
  const allPairs = Array.from(collaborationMap.values())
    .sort((a, b) => b.totalDaysWorked - a.totalDaysWorked)
  
  // Sort projects within each pair by days worked
  allPairs.forEach(pair => {
    pair.projects.sort((a, b) => b.daysWorked - a.daysWorked)
  })
  
  return {
    longestCollaborationPair: allPairs.length > 0 ? allPairs[0] : null, // the requirements said to return "all common projects of the pair" 
    allPairs, // just in case we need to display all pairs
    totalRecords: employeeWorkData.length // case we need to display the total records
  }
};
