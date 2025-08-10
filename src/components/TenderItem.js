// src/components/TenderItem.js
import React from 'react';
import './TenderItem.css';

const TenderItem = ({ title, refNo, date, isCorrigendum }) => {
  return (
    <div className={`tender-item ${isCorrigendum ? 'corrigendum' : ''}`}>
      {isCorrigendum && <span className="corrigendum-badge">Corrigendum</span>}
      <h3>{title}</h3>
      <p className="tender-meta">Ref No: {refNo} | Dated: {date}</p>
    </div>
  );
};

export default TenderItem;