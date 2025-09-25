'use client';

import React from 'react';

export function SimpleShadow() {
  return (
    <div className="w-full h-full relative bg-gradient-to-br from-purple-600 via-blue-500 to-cyan-400 animate-pulse">
      <div className="absolute inset-0 flex items-center justify-center">
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent animate-pulse"></div>
    </div>
  );
}