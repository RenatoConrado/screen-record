'use client';

import UploadForm from './components/UploadForm';
import useUploadForm from './lib/useUploadForm';

export default function Page() {
  const uploadForm = useUploadForm();
  return (
    <div className='wrapper-md upload-page'>
      <div className='title'>
        <h1>Upload</h1>
        <div className={`error-field ${uploadForm.error ? 'error' : ''}`}>
          {uploadForm.error}
        </div>
      </div>
      <UploadForm {...uploadForm} />
    </div>
  );
}
