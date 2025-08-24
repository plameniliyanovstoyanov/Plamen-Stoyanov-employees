
import { useState, useCallback } from 'react';
import { FileUploadState } from '../types';
import { parseCSVFile } from '../utils/csvParser';

/**
 * Custom hook for managing file upload state and CSV processing
 
 * Handles:
 * - File selection and validation
 * - CSV parsing and error collection
 * - Upload state management (loading, errors, success)
 * - File reset functionality
 */


export const useCSVFileUpload = () => {
  const [uploadState, setUploadState] = useState<FileUploadState>({
    isFileSelected: false,
    isProcessing: false,
    hasErrors: false,
    errors: [],
    employeeWorkData: []
  });
  
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  
  const handleFileSelect = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    
    if (!file) {
      setUploadState(prev => ({
        ...prev,
        isFileSelected: false,
        hasErrors: true,
        errors: ['No file selected']
      }))
      return
    }
    
    // Check file type
    if (!file.name.toLowerCase().endsWith('.csv')) {
      setUploadState(prev => ({
        ...prev,
        isFileSelected: false,
        hasErrors: true,
        errors: ['Please select a CSV file']
      }))
      return
    }
    
    setSelectedFile(file)

    setUploadState(prev => ({
      ...prev,
      isFileSelected: true,
      hasErrors: false,
      errors: []
    }))

  }, [])
  
  const processFile = useCallback(async () => {
    if (!selectedFile) {
      setUploadState(prev => ({
        ...prev,
        hasErrors: true,
        errors: ['No file selected']
      }))
      return
    }
    
    setUploadState(prev => ({
      ...prev,
      isProcessing: true,
      hasErrors: false,
      errors: []
    }))
    
    try {

      const { employeeWorkData: parsedEmployeeWorkData, errors } = await parseCSVFile(selectedFile)
      
      if (errors.length > 0) {
        setUploadState(prev => ({
          ...prev,
          isProcessing: false,
          hasErrors: true,
          errors
        }))
        return
      }
      
      setUploadState(prev => ({
        ...prev,
        isProcessing: false,
        hasErrors: false,
        errors: [],
        employeeWorkData: parsedEmployeeWorkData
      }))
      
    } catch (error) {
      setUploadState(prev => ({
        ...prev,
        isProcessing: false,
        hasErrors: true,
        errors: ['Error processing file']
      }))
    }
  }, [selectedFile])
  
  const resetUpload = useCallback(() => {
    setUploadState({
      isFileSelected: false,
      isProcessing: false,
      hasErrors: false,
      errors: [],
      employeeWorkData: []
    })

    setSelectedFile(null);
  }, [])
  
  return {
    uploadState,
    selectedFile,
    handleFileSelect,
    processFile,
    resetUpload
  };
};
