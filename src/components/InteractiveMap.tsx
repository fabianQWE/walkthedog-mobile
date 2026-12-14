import React from 'react';
import { Walker } from '../data/mockData';

interface InteractiveMapProps {
  walkers: Walker[];
  selectedWalkerId?: number;
  onSelectWalker: (walker: Walker) => void;
  height?: number;
  showRoute?: boolean;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  walkers,
  selectedWalkerId,
  onSelectWalker,
  height = 175,
  showRoute = false,
}) => {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: `${height}px`,
        borderRadius: '14px',
        overflow: 'hidden',
        background: '#e8f1ee',
        border: '1px solid #d5e6e3',
      }}
    >
      {/* Mapa vectorial estilizado de Providencia / Nunoa (cero dependencia de API Key) */}
      <svg
        viewBox="0 0 400 220"
        preserveAspectRatio="none"
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        <rect width="400" height="220" fill="#ebf2f0" />
        {/* Areas verdes: Parque Bustamante / Plaza Las Lilas */}
        <ellipse cx="205" cy="115" rx="64" ry="38" fill="#cde3cc" />
        <rect x="285" y="18" width="90" height="52" rx="14" fill="#d5e8d4" />
        <rect x="20" y="145" width="76" height="54" rx="12" fill="#d5e8d4" />

        {/* Calles principales */}
        <path d="M0 55 L400 32" stroke="#ffffff" strokeWidth="8" fill="none" />
        <path d="M0 135 L400 112" stroke="#ffffff" strokeWidth="10" fill="none" />
        <path d="M0 190 L400 175" stroke="#ffffff" strokeWidth="6" fill="none" />
        <path d="M88 0 L118 220" stroke="#ffffff" strokeWidth="8" fill="none" />
        <path d="M210 0 L248 220" stroke="#ffffff" strokeWidth="9" fill="none" />
        <path d="M325 0 L345 220" stroke="#ffffff" strokeWidth="7" fill="none" />

        {/* Ruta GPS activa cuando el paseo esta en curso */}
        {showRoute && (
          <>
            <path
              d="M95 150 Q150 118 205 112 T310 72"
              stroke="#00796B"
              strokeWidth="4.5"
              strokeDasharray="8 6"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="95" cy="150" r="6" fill="#004D40" />
            <circle cx="310" cy="72" r="7" fill="#00796B" stroke="#FFFFFF" strokeWidth="3" />
          </>
        )}

        <text x="180" y="120" fill="#527556" fontSize="11" fontWeight="600">
          Parque
        </text>
        <text x="295" y="48" fill="#527556" fontSize="10" fontWeight="600">
          Plaza Las Lilas
        </text>
      </svg>

      {/* Pines clickeables de paseadores */}
      {!showRoute &&
        walkers.map((w) => {
          const isSelected = w.id === selectedWalkerId;
          return (
            <button
              key={w.id}
              type="button"
              onClick={() => onSelectWalker(w)}
              title={`${w.name} (${w.rating})`}
              style={{
                position: 'absolute',
                left: `${w.mapX}%`,
                top: `${w.mapY}%`,
                transform: 'translate(-50%, -50%)',
                background: isSelected ? '#004D40' : '#00796B',
                color: '#FFFFFF',
                border: '2.5px solid #FFFFFF',
                borderRadius: '999px',
                padding: '4px 9px',
                fontSize: '0.73rem',
                fontWeight: 800,
                boxShadow: '0 4px 10px rgba(0, 77, 64, 0.35)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '3px',
              }}
            >
              <span>★</span>
              <span>{w.rating.toFixed(1)}</span>
            </button>
          );
        })}

      {/* Punto de ubicacion actual del usuario */}
      <div
        title="Tu ubicación aproximada"
        style={{
          position: 'absolute',
          right: '14px',
          bottom: '14px',
          width: '14px',
          height: '14px',
          borderRadius: '50%',
          background: '#2563eb',
          border: '3px solid #ffffff',
          boxShadow: '0 0 0 5px rgba(37, 99, 235, 0.22)',
        }}
      />
    </div>
  );
};
