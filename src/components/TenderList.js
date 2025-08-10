// src/components/TenderList.js
import React from 'react';
import TenderItem from './TenderItem';
import { tenders } from '../data/tenders';
import './TenderList.css';

const TenderList = () => {
  return (
    <div className="tender-container">
      {tenders.map((tender) => (
        <TenderItem 
          key={tender.id}
          title={tender.title}
          refNo={tender.refNo}
          date={tender.date}
          isCorrigendum={tender.isCorrigendum}
        />
      ))}
    </div>
  );
};

export default TenderList;