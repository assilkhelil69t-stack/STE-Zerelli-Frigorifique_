import React from 'react';
import logo from '../assets/images/zerelli-logo.jpg';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  lightText?: boolean;
}

export default function BrandLogo({ className = '', size = 'md' }: BrandLogoProps) {
  const imageSize = size === 'sm' ? 'h-11 w-11' : size === 'lg' ? 'h-20 w-20' : 'h-14 w-14';
  const textSize = size === 'sm' ? 'text-[10px]' : size === 'lg' ? 'text-base' : 'text-xs';

  return (
    <div className={`flex items-center gap-3 select-none font-sans ${className}`}>
      <img
        src={logo}
        alt="STE ZERELLI FRIGORIFIQUE, Teboulba Monastir"
        className={`${imageSize} shrink-0 rounded-full object-cover shadow-sm`}
      />
      <span className={`${textSize} font-extrabold uppercase leading-tight tracking-wide text-[#1269A8]`}>
        STE ZERELLI<br />FRIGORIFIQUE
      </span>
    </div>
  );
}
