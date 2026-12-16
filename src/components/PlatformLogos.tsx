import React from 'react';

export type PlatformId =
  | 'meta'
  | 'google-ads'
  | 'apple-ads'
  | 'linkedin-ads'
  | 'ga4'
  | 'gohighlevel'
  | 'chatgpt'
  | 'claude';

interface LogoProps {
  id: PlatformId;
  className?: string;
}

export const PlatformLogo: React.FC<LogoProps> = ({ id, className = 'w-8 h-8' }) => {
  switch (id) {
    case 'meta':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-label="Meta Ads">
          <defs>
            <linearGradient id="metaGrad" x1="4" y1="24" x2="44" y2="24" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0081FB" />
              <stop offset="0.5" stopColor="#0064E0" />
              <stop offset="1" stopColor="#35D6E8" />
            </linearGradient>
          </defs>
          <path
            d="M14.2 14C9.4 14 6 18.6 6 24.4C6 29.8 9.2 34 13.7 34C17.4 34 20.1 30.8 23.8 24.7C27.5 30.8 30.2 34 34.3 34C38.8 34 42 29.8 42 24.4C42 18.6 38.6 14 33.8 14C29.7 14 26.8 17.2 24 21.6C21.2 17.2 18.3 14 14.2 14ZM14.2 18.4C16.5 18.4 18.6 20.8 21.1 24.7C18.5 28.4 16.4 29.6 13.9 29.6C11.7 29.6 10.2 27.3 10.2 24.4C10.2 21.1 11.8 18.4 14.2 18.4ZM33.8 18.4C36.2 18.4 37.8 21.1 37.8 24.4C37.8 27.3 36.3 29.6 34.1 29.6C31.6 29.6 29.5 28.4 26.9 24.7C29.4 20.8 31.5 18.4 33.8 18.4Z"
            fill="url(#metaGrad)"
          />
        </svg>
      );

    case 'google-ads':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-label="Google Ads">
          <path
            d="M27.6 8.8L14.2 32.1C12.7 34.7 13.6 38 16.2 39.5C18.8 41 22.1 40.1 23.6 37.5L37 14.2C38.5 11.6 37.6 8.3 35 6.8C32.4 5.3 29.1 6.2 27.6 8.8Z"
            fill="#FBBC04"
          />
          <path
            d="M20.4 8.8L33.8 32.1C35.3 34.7 34.4 38 31.8 39.5C29.2 41 25.9 40.1 24.4 37.5L11 14.2C9.5 11.6 10.4 8.3 13 6.8C15.6 5.3 18.9 6.2 20.4 8.8Z"
            fill="#4285F4"
          />
          <circle cx="15.5" cy="34.8" r="5.5" fill="#34A853" />
        </svg>
      );

    case 'apple-ads':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-label="Apple Search Ads">
          <rect x="6" y="6" width="36" height="36" rx="10" fill="url(#appleBg)" />
          <defs>
            <linearGradient id="appleBg" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
              <stop stopColor="#397BFF" />
              <stop offset="1" stopColor="#1D4ED8" />
            </linearGradient>
          </defs>
          <path
            d="M24 14.5L31.8 32.2M24 14.5L16.2 32.2M18.6 27H29.4"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="34.5" cy="14.5" r="2.2" fill="#35D6E8" />
        </svg>
      );

    case 'linkedin-ads':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-label="LinkedIn Ads">
          <rect x="6" y="6" width="36" height="36" rx="8" fill="#0A66C2" />
          <circle cx="16.2" cy="16.8" r="2.6" fill="#FFFFFF" />
          <rect x="13.9" y="21.6" width="4.6" height="14.4" rx="1" fill="#FFFFFF" />
          <path
            d="M23 21.6H27.4V23.8C28.2 22.3 30.1 21.2 32.5 21.2C36.4 21.2 37.8 23.7 37.8 27.6V36H33.2V28.4C33.2 26.3 32.6 25.1 30.8 25.1C28.9 25.1 27.6 26.4 27.6 28.6V36H23V21.6Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'ga4':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-label="Google Analytics 4">
          <rect x="30" y="9" width="8.5" height="30" rx="4.25" fill="#F9AB00" />
          <rect x="19.8" y="19" width="8.5" height="20" rx="4.25" fill="#E37400" />
          <circle cx="13.8" cy="34.8" r="4.5" fill="#E37400" />
        </svg>
      );

    case 'gohighlevel':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-label="GoHighLevel">
          <rect x="6" y="6" width="36" height="36" rx="10" fill="url(#ghlGrad)" />
          <defs>
            <linearGradient id="ghlGrad" x1="6" y1="42" x2="42" y2="6" gradientUnits="userSpaceOnUse">
              <stop stopColor="#16A34A" />
              <stop offset="0.55" stopColor="#2563EB" />
              <stop offset="1" stopColor="#35D6E8" />
            </linearGradient>
          </defs>
          <path
            d="M24 13L31 20H26.5V34H21.5V20H17L24 13Z"
            fill="#FFFFFF"
          />
          <path d="M13 33L18.5 27.5M35 33L29.5 27.5" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );

    case 'chatgpt':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-label="ChatGPT">
          <circle cx="24" cy="24" r="18" fill="#10A37F" fillOpacity="0.16" stroke="#10A37F" strokeWidth="1.6" />
          <path
            d="M24 12.5C27.2 12.5 29.8 14.5 30.8 17.2C33.6 17.9 35.6 20.5 35.6 23.6C35.6 25.5 34.8 27.2 33.5 28.4C33.8 31.3 32.1 34.2 29.1 35.3C27.3 35.9 25.4 35.7 23.8 34.8C22.2 35.7 20.3 35.9 18.5 35.3C15.5 34.2 13.8 31.3 14.1 28.4C12.8 27.2 12 25.5 12 23.6C12 20.5 14 17.9 16.8 17.2C17.8 14.5 20.4 12.5 24 12.5Z"
            stroke="#10A37F"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="24" r="3.6" stroke="#10A37F" strokeWidth="2" />
        </svg>
      );

    case 'claude':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-label="Claude">
          <circle cx="24" cy="24" r="18" fill="#D97757" fillOpacity="0.16" stroke="#D97757" strokeWidth="1.6" />
          <path
            d="M24 12V36M12 24H36M15.5 15.5L32.5 32.5M32.5 15.5L15.5 32.5"
            stroke="#D97757"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="24" cy="24" r="3.2" fill="#FFFFFF" stroke="#D97757" strokeWidth="2" />
        </svg>
      );
  }
};
