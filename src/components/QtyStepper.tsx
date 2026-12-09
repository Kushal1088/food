import React from 'react';
import { Minus, Plus } from 'lucide-react';

interface QtyStepperProps {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  itemName: string;
  compact?: boolean;
}

export const QtyStepper: React.FC<QtyStepperProps> = ({
  quantity,
  onIncrement,
  onDecrement,
  itemName,
  compact = false,
}) => {
  return (
    <div
      className={`inline-flex items-center rounded-xl bg-chilli text-white font-heading font-bold shadow-chunky overflow-hidden ${
        compact ? 'h-9' : 'h-11'
      }`}
    >
      <button
        type="button"
        onClick={onDecrement}
        aria-label={`Remove one ${itemName}`}
        className={`flex items-center justify-center hover:bg-chilli-dark active:bg-chilli-dark transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-marigold ${
          compact ? 'w-9 h-9' : 'w-11 h-11'
        }`}
      >
        <Minus className="w-4 h-4" strokeWidth={2.75} />
      </button>
      <span
        className="min-w-[2rem] text-center text-sm sm:text-base select-none"
        aria-live="polite"
      >
        {quantity}
      </span>
      <button
        type="button"
        onClick={onIncrement}
        aria-label={`Add one more ${itemName}`}
        className={`flex items-center justify-center hover:bg-chilli-dark active:bg-chilli-dark transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-marigold ${
          compact ? 'w-9 h-9' : 'w-11 h-11'
        }`}
      >
        <Plus className="w-4 h-4" strokeWidth={2.75} />
      </button>
    </div>
  );
};
