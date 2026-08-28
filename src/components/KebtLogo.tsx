import React from 'react';
import kebtLogoImg from '../assets/images/kebt_official_logo_1787914790536.jpg';
import { useSiteData } from '../context/SiteDataContext';

interface KebtLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
  variant?: 'light' | 'dark' | 'header';
  src?: string;
}

export const KebtLogo: React.FC<KebtLogoProps> = ({
  className = '',
  size = 'md',
  src,
}) => {
  const { companyInfo } = useSiteData();
  
  // Use custom passed src or uploaded company logo or the official bundled image asset
  const imageSource = src || companyInfo?.logoUrl || kebtLogoImg;

  const heightClasses = {
    sm: 'h-10 sm:h-12',
    md: 'h-14 sm:h-16 md:h-18',
    lg: 'h-24 sm:h-28',
    xl: 'h-32 sm:h-40',
  }[size];

  return (
    <div className={`inline-flex items-center justify-center select-none ${className}`}>
      <img
        src={imageSource}
        alt={companyInfo?.nameAr || 'شركة الكارما للأعمال الهندسية والتجارية KEBT'}
        className={`${heightClasses} w-auto max-w-full object-contain block`}
        referrerPolicy="no-referrer"
        loading="eager"
      />
    </div>
  );
};
