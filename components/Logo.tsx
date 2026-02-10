import React from 'react';
import logo from './logo/logos.jpg'; // Assuming you have a logo image in the specified path

import { LOGO_PLACEHOLDER_URL } from '../constants';

export const Logo: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`flex flex-row items-center justify-center  ${className}`}>

      {/* Using the constant URL allows you to easily swap the logo by updating 'constants.ts' */}
      <img src={logo} alt="Colb Finance" className="h-20 w-auto object-contain drop-shadow-lg filter gap-1" />

      <div className='flex items-center gap-2'>
        <span className='text-[24px] font-bold text-black/90 tracking-[0.4em] uppercase'> COLB </span>
      </div>
      <div className="flex flex-col items-center">
        <span className="text-[15px] font-bold text-black/90 tracking-[0.4em] uppercase drop-shadow-md">
          Finance
        </span>
      </div>
    </div>
  );
};