import React from 'react';
import { ClipLoader } from 'react-spinners';

const LoadingSpinner = ({ fullScreen = false }) => {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: fullScreen ? '100vh' : '100%'
    }}>
      <ClipLoader size={50} color="#36d7b7" />
    </div>
  );
};

export default LoadingSpinner;