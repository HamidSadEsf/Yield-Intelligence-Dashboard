import React from 'react';
import { YieldDriver } from '../types/schema';

interface OverrideActionProps {
  driverName?: string;
  onOverride?: (value: number) => void;
  onCancel?: () => void;
}

const OverrideAction: React.FC<OverrideActionProps> = ({ driverName, onOverride }) => {
  const handleClick = () => {
    if (onOverride) {
      // For demo purposes, we use a fixed value or could add an input
      onOverride(0.1); // Default 10% adjustment for demo
    }
  };

  return (
    <button
      className="px-3 py-1 text-xs font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
      onClick={handleClick}
    >
      Override
    </button>
  );
};

export default OverrideAction;
