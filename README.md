# Employee Collaboration Analyzer

React application that analyzes CSV data for employees and finds the pairs who worked together the longest.

## What it does:

1. **Uploads CSV file** with employee data
2. **Analyzes the data** and finds collaborations
3. **Shows results** - the longest pair and their projects

## Structure:

### Components:
- **EmployeeWorkRecordsUploader** - uploads CSV files with employee work data
- **EmployeeWorkRecordsTable** - shows uploaded employee work records
- **EmployeeWorkRecordsCollaborationResults** - shows longest working pair

### Logics:
- **csvParser** - reads CSV files
- **dateUtils** - works with dates
- **collaborationAnalyzer** - finds collaborations

### Hook:
- **useCSVFileUpload** - manages file upload

## AI-assisted development

Parts were developed with the help of Claude Sonnet 4 AI:
  ### **CSV parser with validation**
- **AI tool**: Claude Sonnet 4  
- **Prompt**:  
  "Create a complete CSV parser that handles file reading, header validation, data parsing, and error collection with these requirements:  
   - Validate CSV headers: `EmpID`, `ProjectID`, `DateFrom`, `DateTo`.  
   - Handle `NULL` values in `DateTo` field (convert to today's date).  
   - Validate employee and project IDs are numeric.  
   - Parse multiple date formats (`MM/DD/YYYY`, `DD/MM/YYYY`, `MMM DD YYYY`, etc.).  
   - Validate date ranges (`DateFrom <= DateTo`).  
   - Collect all errors in an array and return them together with the records so they can be displayed to the user.  
   - Use the `parseDateString` function provided to parse dates.  
   - Use TypeScript and the `EmployeeRecord` type.  
   - Add comments to the code to explain the logic."  

## License

This project is licensed under the MIT License.