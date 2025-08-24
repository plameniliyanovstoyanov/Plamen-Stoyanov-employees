import React, { useEffect } from 'react';
import { useCSVFileUpload } from '../hooks/useCSVFileUpload';
import '../styles/components/EmployeeWorkRecordsUploader.scss';

interface FileUploaderProps {
  onFileProcessed: (employeeWorkData: any[]) => void
  onReset?: () => void
}

const FileUploader: React.FC<FileUploaderProps> = ({ onFileProcessed, onReset }) => {
  const {
    uploadState,
    selectedFile,
    handleFileSelect,
    processFile,
    resetUpload
  } = useCSVFileUpload()

  const handleProcessFile = async () => {
    await processFile()
  };

  const handleClear = () => {
    resetUpload();
    
    if (onReset) {
      onReset()
    }
  };

  // Watch for changes in uploadState.employeeWorkData and call onFileProcessed
  useEffect(() => {
  
    if (!uploadState.isProcessing && !uploadState.hasErrors && uploadState.employeeWorkData.length > 0) {
      onFileProcessed(uploadState.employeeWorkData);
    }
    
  }, [uploadState.employeeWorkData, uploadState.isProcessing, uploadState.hasErrors, onFileProcessed])

  return (
    <div className="file-uploader">
      <div className="file-uploader__content">
        <div className="form-group">
          <label htmlFor="csvFile">CSV File</label>
          <div className="file-input-wrapper">
            <input
              type="file"
              id="csvFile"
              accept=".csv"
              onChange={handleFileSelect}
              className="file-input"
            />
            {selectedFile && (
              <div className="file-info">
                <span>{(selectedFile.size / 1024).toFixed(1)} KB</span>
              </div>
            )}
          </div>
        </div>

        {uploadState.hasErrors && (
          <div className="error">
            <ul>
              {uploadState.errors.map((error, index) => (
                <li  key={index}>{error}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="file-uploader__actions">
          {uploadState.isFileSelected && !uploadState.hasErrors && (
            <button
              className="btn btn--primary"
              onClick={handleProcessFile}
              disabled={uploadState.isProcessing}
            >
               {(
                 'Analyze'
               )}
          </button>
          )}
          
        <button
          className="btn btn--secondary"
          onClick={handleClear}
          disabled={uploadState.isProcessing}
            >
              Clear
            </button>
            <p>Upload CSV data to analyze collaborations</p>
        </div>
      </div>
    </div>
  );

}

export default FileUploader
