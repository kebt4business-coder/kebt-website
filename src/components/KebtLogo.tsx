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
  
  // If companyInfo.logoUrl is invalid or relative path to dev src, prefer kebtLogoImg bundled asset
  const isCustomUploaded = companyInfo?.logoUrl && companyInfo.logoUrl.startsWith('data:');
  const imageSource = src || (isCustomUploaded ? companyInfo.logoUrl : kebtLogoImg);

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
        onError={(e) => {
          // Fallback to bundled asset if path fails
          (e.target as HTMLImageElement).src = kebtLogoImg;
        }}
        referrerPolicy="no-referrer"
        loading="eager"
      />
    </div>
  );
};
