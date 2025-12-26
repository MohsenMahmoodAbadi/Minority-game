/** @jsx React.createElement */
/** @jsxFrag React.Fragment */
import React from 'react';
import { COLORS, ColorOption } from '../types';

interface ColorGridProps {
  onSelect: (colorId: string) => void;
  disabled: boolean;
}

export const ColorGrid: React.FC<ColorGridProps> = ({ onSelect, disabled }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-3xl mx-auto p-4">
      {COLORS.map((color) => (
        <button
          key={color.id}
          onClick={() => onSelect(color.id)}
          disabled={disabled}
          className={`
            group relative overflow-hidden rounded-xl aspect-square shadow-lg 
            transition-all duration-300 ease-out
            ${disabled ? 'opacity-50 cursor-not-allowed grayscale' : 'hover:scale-105 hover:shadow-2xl cursor-pointer'}
          `}
          aria-label={`Choose ${color.name}`}
        >
          {/* Background Color */}
          <div className={`absolute inset-0 ${color.tailwindClass} transition-opacity duration-300`} />
          
          {/* Shine effect */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

          {/* Label */}
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent">
            <span className="text-white font-bold text-lg tracking-wide drop-shadow-md">
              {color.name}
            </span>
          </div>
          
          {/* Selection Ring (active state visualization handled by parent usually, but nice touch here) */}
          <div className="absolute inset-0 border-4 border-transparent group-hover:border-white/20 rounded-xl transition-colors duration-300" />
        </button>
      ))}
    </div>
  );
};