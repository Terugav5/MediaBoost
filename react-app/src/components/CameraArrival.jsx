import React, { useState, useEffect, createContext, useContext } from 'react';
import './CameraArrival.css';

const CameraContext = createContext({ snapshotTaken: false });

export const useCamera = () => useContext(CameraContext);

const CameraArrival = ({ children }) => {
  const [snapshotTaken, setSnapshotTaken] = useState(false);
  const [isMounting, setIsMounting] = useState(true);

  useEffect(() => {
    // Sequência de animação da câmera
    const timer = setTimeout(() => {
      setSnapshotTaken(true);
      
      // Remove o overlay da câmera após o flash
      setTimeout(() => {
        setIsMounting(false);
      }, 1500);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <CameraContext.Provider value={{ snapshotTaken }}>
      {/* Interface da Câmera */}
      {isMounting && (
        <div className={`camera-container ${snapshotTaken ? 'fadeOut' : ''}`}>
          <div className="viewfinder">
            <div className="viewfinder-corner-tl"></div>
            <div className="viewfinder-corner-tr"></div>
            <div className="viewfinder-corner-bl"></div>
            <div className="viewfinder-corner-br"></div>
            <div className="focus-ring"></div>
            
            {!snapshotTaken && (
              <div className="rec-light">
                <div className="rec-dot"></div>
                <span>REC</span>
              </div>
            )}
            
            <div className="camera-info">
              00:00:0{snapshotTaken ? '2' : '1'} &nbsp; • ISO 400 &nbsp; • 1/60
            </div>
          </div>
        </div>
      )}

      {/* Animação do Obturador */}
      <div className={`shutter-overlay ${snapshotTaken ? 'shutter-open' : ''}`}>
        <div className="shutter-top"></div>
        <div className="shutter-bottom"></div>
      </div>

      {/* Efeito de Flash */}
      <div className={`flash-effect ${snapshotTaken ? 'animate' : ''}`}></div>

      {children}
    </CameraContext.Provider>
  );
};

export default CameraArrival;

