import React, { useState, useRef } from 'react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';

interface UploadResult {
  success: boolean;
  message: string;
  data?: {
    totalRecords: number;
    inserted: number;
    updated: number;
  };
}

export const ExcelUpload: React.FC = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadResult, setUploadResult] = useState<UploadResult | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
        setUploadResult({
          success: false,
          message: 'Please select a valid Excel file (.xlsx or .xls)'
        });
        return;
      }
      setSelectedFile(file);
      setUploadResult(null);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setUploadResult({
        success: false,
        message: 'Please select a file first'
      });
      return;
    }

    setIsUploading(true);
    setUploadResult(null);

    try {
      const formData = new FormData();
      formData.append('excelFile', selectedFile);

      const response = await fetch('http://localhost:3001/api/upload', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();
      setUploadResult(result);

      if (result.success) {
        // Clear the file input
        setSelectedFile(null);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      }
    } catch (error) {
      console.error('Upload error:', error);
      setUploadResult({
        success: false,
        message: 'Failed to upload file. Please check if the backend server is running.'
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault();
  };

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault();
    const files = event.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      if (file.name.endsWith('.xlsx') || file.name.endsWith('.xls')) {
        setSelectedFile(file);
        setUploadResult(null);
      } else {
        setUploadResult({
          success: false,
          message: 'Please select a valid Excel file (.xlsx or .xls)'
        });
      }
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <Card className="p-6">
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900">Import Safety Data</h2>
            <p className="text-gray-600 mt-2">
              Upload an Excel file to import safety metrics data into the dashboard
            </p>
          </div>

          {/* File Upload Area */}
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              selectedFile ? 'border-blue-400 bg-blue-50' : 'border-gray-300 hover:border-gray-400'
            }`}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            <div className="space-y-4">
              <div className="text-4xl">📊</div>

              {selectedFile ? (
                <div className="space-y-2">
                  <p className="text-lg font-medium text-blue-700">{selectedFile.name}</p>
                  <p className="text-sm text-gray-600">
                    Size: {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="text-lg font-medium text-gray-700">
                    Drag and drop your Excel file here
                  </p>
                  <p className="text-gray-600">or click to browse</p>
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept=".xlsx,.xls"
                onChange={handleFileSelect}
                className="hidden"
                id="excel-upload"
              />

              <Button
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
              >
                Choose Excel File
              </Button>
            </div>
          </div>

          {/* Upload Button */}
          {selectedFile && (
            <div className="text-center">
              <Button
                onClick={handleUpload}
                disabled={isUploading}
                className="px-8 py-2"
              >
                {isUploading ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Importing...</span>
                  </div>
                ) : (
                  'Import Data'
                )}
              </Button>
            </div>
          )}

          {/* Result Message */}
          {uploadResult && (
            <div
              className={`p-4 rounded-lg ${
                uploadResult.success
                  ? 'bg-green-50 border border-green-200 text-green-800'
                  : 'bg-red-50 border border-red-200 text-red-800'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  {uploadResult.success ? (
                    <div className="w-5 h-5 text-green-600">✓</div>
                  ) : (
                    <div className="w-5 h-5 text-red-600">✗</div>
                  )}
                </div>
                <div className="space-y-2">
                  <p className="font-medium">{uploadResult.message}</p>
                  {uploadResult.success && uploadResult.data && (
                    <div className="text-sm space-y-1">
                      <p>Total records processed: {uploadResult.data.totalRecords}</p>
                      <p>New records added: {uploadResult.data.inserted}</p>
                      <p>Existing records updated: {uploadResult.data.updated}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Instructions */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-medium text-gray-900 mb-2">Instructions:</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Ensure your Excel file has a 'Data' sheet with the correct format</li>
              <li>• First row should contain headers, second row should contain 'Target' and 'Actual' labels</li>
              <li>• Data should start from the third row with monthly entries</li>
              <li>• New imports will update existing data for the same month and year</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
};