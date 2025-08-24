/**
 * AI-Generated CSV Parser
 * 
 * Prompt: "Create a complete CSV parser that handles file reading, header validation, data parsing, and error collection with these requirements:
 * - Validate CSV headers: EmpID, ProjectID, DateFrom, DateTo
 * - Handle NULL values in DateTo field (convert to today's date)
 * - Validate employee and project IDs are numeric
 * - Parse multiple date formats (MM/DD/YYYY, DD/MM/YYYY, MMM DD YYYY, etc.)
 * - Validate date ranges (DateFrom <= DateTo)
 * - Collect all errors in an array and return them with records so I can display them to the user"
 * - Use the parseDateString provided to parse the dates
 * - Use TypeScript and EmployeeRecord type
 * - Add comments to the code to explain the logic
 * 
 * Why Approved: I had no knowledge of CSV parsing. The AI provided a complete solution that handles my requirements and error scenarios. In working condition I will either use a library like PapaParse or help again from the AI.
 */

import { EmployeeWorkData } from '../types';
import { parseDateString } from './dateUtils';

export const parseCSVFile = (file: File): Promise<{ employeeWorkData: EmployeeWorkData[], errors: string[] }> => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    const errors: string[] = [];
    
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const lines = content.split('\n').filter(line => line.trim());
      
      if (lines.length === 0) {
        errors.push('CSV file is empty');
        resolve({ employeeWorkData: [], errors });
        return;
      }
      
      // Check headers
      const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
      const expectedHeaders = ['empid', 'projectid', 'datefrom', 'dateto'];
      
      if (!expectedHeaders.every(header => headers.includes(header))) {
        errors.push('Invalid CSV headers. Expected: EmpID, ProjectID, DateFrom, DateTo');
        resolve({ employeeWorkData: [], errors });
        return;
      }
      
      const employeeWorkData: EmployeeWorkData[] = [];
      
      // Process data rows
      for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;
        
        const values = line.split(',').map(v => v.trim());
        
        if (values.length !== 4) {
          errors.push(`Row ${i + 1}: Invalid number of columns`);
          continue;
        }
        
        const [empId, projectId, dateFrom, dateTo] = values;
        
        // Validate employee ID
        if (!empId || isNaN(Number(empId))) {
          errors.push(`Row ${i + 1}: Invalid Employee ID`);
          continue;
        }
        
        // Validate project ID
        if (!projectId || isNaN(Number(projectId))) {
          errors.push(`Row ${i + 1}: Invalid Project ID`);
          continue;
        }
        
        // Parse dates
        const parsedDateFrom = parseDateString(dateFrom);
        const parsedDateTo = parseDateString(dateTo);
        
        if (!parsedDateFrom) {
          errors.push(`Row ${i + 1}: Invalid DateFrom format`);
          continue;
        }
        
        // DateTo can be NULL (will be set to today's date)
        if (!parsedDateTo) {
          errors.push(`Row ${i + 1}: Invalid DateTo format`);
          continue;
        }
        
        // Validate date range (DateFrom should not be after DateTo)
        if (parsedDateFrom > parsedDateTo) {
          errors.push(`Row ${i + 1}: DateFrom cannot be after DateTo`);
          continue;
        }
        
        employeeWorkData.push({
          employeeId: empId,
          projectId: projectId,
          dateFrom: parsedDateFrom.toISOString().split('T')[0],
          dateTo: parsedDateTo.toISOString().split('T')[0]
        });
      }
      
      resolve({ employeeWorkData, errors });
    };
    
    reader.onerror = () => {
      errors.push('Error reading file');
      resolve({ employeeWorkData: [], errors });
    };
    
    reader.readAsText(file);
  });
};
