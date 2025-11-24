import React from 'react';

interface SliderProps {
  min: number;
  max: number;
  value: number;
  onChange: (value: number) => void;
  step?: number;
  labels?: { [key: number]: string };
  showValue?: boolean;
  className?: string;
}

export function Slider({ 
  min, 
  max, 
  value, 
  onChange, 
  step = 1, 
  labels,
  showValue = false,
  className = '' 
}: SliderProps) {
  const percentage = ((value - min) / (max - min)) * 100;
  
  return (
    <div className={`w-full ${className}`}>
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          step={step}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-2 rounded-full appearance-none cursor-pointer slider-thumb"
          style={{
            background: `linear-gradient(to right, var(--primary-terracotta) 0%, var(--primary-terracotta) ${percentage}%, #E5E5E5 ${percentage}%, #E5E5E5 100%)`
          }}
        />
      </div>
      
      {labels && (
        <div className="flex justify-between mt-2">
          {Object.entries(labels).map(([key, label]) => (
            <span 
              key={key} 
              className={`text-caption ${Number(key) === value ? 'text-[var(--primary-terracotta)]' : 'text-[var(--text-secondary)]'}`}
            >
              {label}
            </span>
          ))}
        </div>
      )}
      
      {showValue && (
        <div className="text-center mt-2 text-[var(--primary-terracotta)]">
          {value}
        </div>
      )}
      
      <style>{`
        .slider-thumb::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: var(--primary-terracotta);
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
        
        .slider-thumb::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: var(--primary-terracotta);
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </div>
  );
}