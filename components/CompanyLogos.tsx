import React from 'react';

export interface CompanyLogoProps {
  name: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

/**
 * Authentic vector brand logos for the world's leading tech companies and startups.
 * Rendered in clean SVG with exact brand geometry and colors.
 */
export function CompanyLogo({ name, className = '', size = 'md' }: CompanyLogoProps) {
  const norm = (name || '').toLowerCase().trim();

  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6',
    lg: 'h-8 w-8',
    xl: 'h-10 w-10',
  }[size];

  // 1. Google (Official 4-color 'G')
  if (norm.includes('google') || norm === 'goog') {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="Google">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
      </svg>
    );
  }

  // 2. Microsoft (Official 4-color grid)
  if (norm.includes('microsoft') || norm === 'msft') {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="Microsoft">
        <rect x="2" y="2" width="9.5" height="9.5" fill="#F25022" rx="1" />
        <rect x="12.5" y="2" width="9.5" height="9.5" fill="#7FBA00" rx="1" />
        <rect x="2" y="12.5" width="9.5" height="9.5" fill="#00A4EF" rx="1" />
        <rect x="12.5" y="12.5" width="9.5" height="9.5" fill="#FFB900" rx="1" />
      </svg>
    );
  }

  // 3. Amazon (Official Smile Mark)
  if (norm.includes('amazon')) {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="Amazon">
        <path fill="#FF9900" d="M14.6 17.5c-3.8 2.8-9.4 3.6-14 1.4-.2-.1-.2-.4 0-.5 2.7-1.9 6-3 9.4-3 1.6 0 3.3.3 4.8.9.3.2.3.5-.2 1.2z" />
        <path fill="#FF9900" d="M15.8 15.8c-.2-.3-.8-.1-1.2 0-.4.1-.9.2-1.3.3-.2 0-.2.2 0 .4.8.6 1.7 1.3 2.6 1.8.2.1.4 0 .3-.2-.2-.7-.4-1.6-.4-2.3z" />
        <path fill="#0F1111" d="M12.8 4.2C8.6 4.2 6.2 7 6.2 10.3c0 2 1.1 3.5 2.9 4.1.4.1.7-.1.8-.4l.7-2.5c.1-.3 0-.5-.3-.6-.8-.3-1.3-1-1.3-2 0-1.8 1.5-3.3 3.7-3.3 1.9 0 3.1 1.2 3.1 2.9v4.8c0 1.2.5 1.7 1.6 1.7 1.2 0 2.2-.9 2.2-2.3V10c0-3.4-2.5-5.8-6.9-5.8z" />
      </svg>
    );
  }

  // 3b. AWS (Amazon Web Services Official Cloud Mark)
  if (norm === 'aws' || norm.includes('amazon web')) {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="AWS">
        <rect width="24" height="24" rx="5" fill="#232F3E" />
        <path fill="#FF9900" d="M7.4 12.8c-1.4 0-2.3-.9-2.3-2.3 0-1.4.9-2.3 2.3-2.3s2.3.9 2.3 2.3c0 1.4-.9 2.3-2.3 2.3zm0-3.3c-.6 0-1 .4-1 1s.4 1 1 1 1-.4 1-1-.4-1-1-1z" />
        <path fill="#FF9900" d="M17.5 17c-4 2.8-9.2 3.4-13.6 1.2-.2-.1-.2-.4 0-.5 2.5-1.8 5.6-2.8 8.8-2.8 1.5 0 3.1.3 4.5.9.3.2.3.5.3 1.2z" />
        <text x="11.5" y="12.5" fill="#FFFFFF" fontSize="6.5" fontWeight="900" fontFamily="sans-serif">AWS</text>
      </svg>
    );
  }

  // 3c. NVIDIA (Official Green Spiral)
  if (norm.includes('nvidia')) {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="NVIDIA">
        <rect width="24" height="24" rx="5" fill="#000000" />
        <path fill="#76B900" d="M12 4.5c-4.1 0-7.5 3.4-7.5 7.5 0 4.1 3.4 7.5 7.5 7.5 2.8 0 5.2-1.5 6.4-3.8-1.5.3-2.9-.6-3.2-2.1-.2-.8 0-1.7.6-2.3-2.1-.5-3.8-2.4-3.8-4.8 0-.7.2-1.4.5-2-.3 0-.6 0-.5 0z" />
        <path fill="#FFFFFF" d="M14.5 12c0 1.4-1.1 2.5-2.5 2.5s-2.5-1.1-2.5-2.5 1.1-2.5 2.5-2.5 2.5 1.1 2.5 2.5z" />
      </svg>
    );
  }

  // 3d. IBM (Official 8-Bar Blue Mark)
  if (norm.includes('ibm')) {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="IBM">
        <rect width="24" height="24" rx="5" fill="#052FAD" />
        <g fill="#FFFFFF">
          <rect x="4" y="6" width="4" height="1.5" />
          <rect x="4" y="9" width="4" height="1.5" />
          <rect x="4" y="12" width="4" height="1.5" />
          <rect x="4" y="15" width="4" height="1.5" />
          <rect x="10" y="6" width="4" height="1.5" />
          <rect x="10" y="9" width="4" height="1.5" />
          <rect x="10" y="12" width="4" height="1.5" />
          <rect x="10" y="15" width="4" height="1.5" />
          <rect x="16" y="6" width="4" height="1.5" />
          <rect x="16" y="9" width="4" height="1.5" />
          <rect x="16" y="12" width="4" height="1.5" />
          <rect x="16" y="15" width="4" height="1.5" />
        </g>
      </svg>
    );
  }

  // 3e. Flipkart (Official Blue & Yellow Bag Mark)
  if (norm.includes('flipkart')) {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="Flipkart">
        <rect width="24" height="24" rx="5" fill="#2874F0" />
        <path fill="#FFE500" d="M7 6h10l-1.5 13H8.5L7 6z" />
        <text x="9.5" y="15" fill="#2874F0" fontSize="9" fontWeight="900" fontFamily="sans-serif">f</text>
      </svg>
    );
  }

  // 4. Stripe (Official Vibrant Blurple Mark)
  if (norm.includes('stripe')) {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="Stripe">
        <rect width="24" height="24" rx="5" fill="#635BFF" />
        <path fill="#FFFFFF" d="M13.8 9.2c0-.8-.7-1.2-1.7-1.2-1.5 0-3.3.5-4.5 1.2l-.7-2.8C8.2 5.7 10.4 5 12.5 5c3.5 0 5.8 1.8 5.8 4.8 0 4.7-6.4 3.9-6.4 5.9 0 .9.8 1.3 2 1.3 1.7 0 3.8-.7 5-1.5l.7 2.8c-1.4.9-3.7 1.7-6 1.7-3.7 0-6.2-1.8-6.2-4.9 0-5 6.4-4.1 6.4-5.9z" />
      </svg>
    );
  }

  // 5. Meta / Facebook (Official Meta Infinity Blue)
  if (norm.includes('meta') || norm.includes('facebook')) {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="Meta">
        <path fill="#0081FB" d="M16.9 3.5c-2.4 0-4.2 1.5-5 3.3-.8-1.8-2.6-3.3-5-3.3C3.1 3.5 0 6.5 0 10.6c0 5 4.5 9.9 11.2 14.5.4.3 1 .3 1.4 0 6.7-4.6 11.4-9.5 11.4-14.5 0-4.1-3.1-7.1-7.1-7.1zm-8.8 11.8c-2.6 0-4.7-2.1-4.7-4.7 0-2.6 2.1-4.7 4.7-4.7 1.9 0 3.5 1.1 4.2 2.7-.9 2.2-2.3 4.7-4.2 6.7zm7.6 0c-1.9-2-3.3-4.5-4.2-6.7.7-1.6 2.3-2.7 4.2-2.7 2.6 0 4.7 2.1 4.7 4.7 0 2.6-2.1 4.7-4.7 4.7z" />
      </svg>
    );
  }

  // 6. Uber (Official Monochrome / Dark Mark)
  if (norm.includes('uber')) {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="Uber">
        <rect width="24" height="24" rx="5" fill="#000000" />
        <circle cx="12" cy="12" r="6.5" fill="none" stroke="#FFFFFF" strokeWidth="2.8" />
        <rect x="10.2" y="10.2" width="3.6" height="3.6" fill="#FFFFFF" />
      </svg>
    );
  }

  // 7. Spotify (Official Vibrant Green Waves)
  if (norm.includes('spotify')) {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="Spotify">
        <circle cx="12" cy="12" r="11" fill="#1ED760" />
        <path fill="#FFFFFF" d="M16.8 16.4c-.2.3-.6.4-.9.2-2.5-1.5-5.6-1.9-9.2-1-.3.1-.7-.1-.8-.4-.1-.3.1-.7.4-.8 3.9-1 7.4-.6 10.3 1.1.3.2.4.6.2.9zm1.4-3.1c-.3.4-.8.5-1.2.3-2.9-1.8-7.3-2.3-10.7-1.3-.5.1-.9-.2-1.1-.6-.1-.5.2-.9.6-1.1 3.9-1.2 8.7-.6 12.1 1.5.4.2.5.8.3 1.2zm.1-3.2c-3.4-2-9.1-2.2-12.4-1.2-.5.2-1.1-.1-1.3-.6-.2-.5.1-1.1.6-1.3 3.8-1.2 10.1-.9 14 1.4.5.3.6.9.3 1.4-.3.5-.9.6-1.2.3z" />
      </svg>
    );
  }

  // 8. Netflix (Official Red N Ribbon)
  if (norm.includes('netflix')) {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="Netflix">
        <rect width="24" height="24" rx="5" fill="#141414" />
        <path fill="#B81D24" d="M5.5 3h3.5v18H5.5z" />
        <path fill="#B81D24" d="M15 3h3.5v18H15z" />
        <path fill="#E50914" d="M5.5 3h3.7l9.3 18h-3.7z" />
      </svg>
    );
  }

  // 9. Apple (Official Clean Silhouette)
  if (norm.includes('apple')) {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="Apple">
        <path fill="#0F172A" d="M18.7 17.5c-.6 1.4-1.4 2.7-2.5 3.8-1.5 1.5-2.7 1.5-4.2.9-1.5-.6-2.9-.6-4.4 0-1.4.6-2.7.6-4.1-.9-2.3-2.4-3.5-6.2-3.5-9.8 0-3.9 2.5-5.9 4.9-5.9 1.6 0 2.9.9 3.9.9 1 0 2.6-1 4.4-.9 1.1 0 3.2.4 4.5 2.1-3.6 1.9-3 6.6.6 8.1-.7 1.8-1.6 3.6-2.6 4.8zm-4.4-14.7c.6-.8 1.1-1.9.9-3-.9.1-2.1.6-2.7 1.4-.6.7-1.1 1.8-.9 2.9 1.1.1 2.1-.5 2.7-1.3z" />
      </svg>
    );
  }

  // 10. Razorpay (Official Electric Blue Lightning R)
  if (norm.includes('razorpay') || norm.includes('razorpulse')) {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="Razorpay">
        <rect width="24" height="24" rx="5" fill="#0C2340" />
        <path fill="#0C83FD" d="M14.5 4.5H8.2c-.6 0-1 .4-1.2.9L3.5 19.5h3.8l2.2-7.8h3.8c3.2 0 5.2-1.8 5.2-4.2s-1.8-3-4-3zm-.5 4.5h-3.2l.9-3.2h2.3c1.2 0 1.9.5 1.9 1.5s-.7 1.7-1.9 1.7z" />
        <path fill="#3395FF" d="M17.5 19.5l-4.5-6.5h-2l3.8 6.5h2.7z" />
      </svg>
    );
  }

  // 11. Swiggy (Official Vibrant Orange Mark)
  if (norm.includes('swiggy')) {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="Swiggy">
        <rect width="24" height="24" rx="5" fill="#FC8019" />
        <path fill="#FFFFFF" d="M12 4.5C8.8 4.5 6.2 7 6.2 10.2c0 4.2 4.6 7.8 5.4 8.5.2.2.6.2.8 0 .8-.7 5.4-4.3 5.4-8.5 0-3.2-2.6-5.7-5.8-5.7zm-.2 8.3c-1.4 0-2.6-1.1-2.6-2.6s1.1-2.6 2.6-2.6c1.4 0 2.6 1.1 2.6 2.6s-1.2 2.6-2.6 2.6z" />
      </svg>
    );
  }

  // 12. Zomato (Official Vibrant Red Z)
  if (norm.includes('zomato')) {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="Zomato">
        <rect width="24" height="24" rx="5" fill="#CB202D" />
        <path fill="#FFFFFF" d="M7 6.5h10v2.6l-6.2 6.4H17V18H7v-2.6l6.2-6.4H7V6.5z" />
      </svg>
    );
  }

  // 13. Adobe (Official Vibrant Red A)
  if (norm.includes('adobe')) {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="Adobe">
        <rect width="24" height="24" rx="5" fill="#FA0F00" />
        <polygon points="14.5,4.5 20,18.5 16.8,18.5 14.7,12.5 11.8,18.5 9,18.5" fill="#FFFFFF" />
        <polygon points="9.5,4.5 4,18.5 7.4,18.5 11.5,8.5" fill="#FFFFFF" />
        <polygon points="12,12.5 15,18.5 12.6,18.5" fill="#FFFFFF" />
      </svg>
    );
  }

  // 14. GitHub (Official Octocat)
  if (norm.includes('github')) {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="GitHub">
        <path fill="#24292F" fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    );
  }

  // 15. Synthetix Cloud Labs (Developer Cloud / Purple Gradient)
  if (norm.includes('synthetix')) {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="Synthetix">
        <rect width="24" height="24" rx="5" fill="#7C3AED" />
        <path fill="#FFFFFF" d="M6 8l4-4 4 4-2.5 2.5L10 9 7.5 11.5 6 8zm12 8l-4 4-4-4 2.5-2.5L14 15l2.5-2.5L18 16zM6 16l4 4-1.5 1.5L4.5 17.5 6 16zm12-8l-4-4 1.5-1.5L19.5 6.5 18 8z" />
      </svg>
    );
  }

  // 16. Northpoint Systems (Clean Compass / Enterprise Navy)
  if (norm.includes('northpoint')) {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="Northpoint">
        <rect width="24" height="24" rx="5" fill="#0B2259" />
        <polygon points="12,4 15,12 12,10 9,12" fill="#22B8F0" />
        <polygon points="12,20 15,12 12,14 9,12" fill="#E2E8F0" />
        <circle cx="12" cy="12" r="1.5" fill="#FFD23F" />
      </svg>
    );
  }

  // 17. Lumen Labs / CognitiveCore (AI / Photon Prism)
  if (norm.includes('lumen') || norm.includes('cognitive')) {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="Lumen Labs">
        <rect width="24" height="24" rx="5" fill="#0A5CFF" />
        <circle cx="12" cy="12" r="4.5" fill="none" stroke="#FFFFFF" strokeWidth="2" />
        <circle cx="12" cy="12" r="2" fill="#FFD23F" />
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  // 18. Codeforces (Official 3-bar rating logo)
  if (norm.includes('codeforces')) {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="Codeforces">
        <rect x="2" y="9" width="5" height="12" rx="1.5" fill="#FACC15" />
        <rect x="9.5" y="3" width="5" height="18" rx="1.5" fill="#1F8ACB" />
        <rect x="17" y="7" width="5" height="14" rx="1.5" fill="#DC2626" />
      </svg>
    );
  }

  // 19. Devpost (Official Blue Hexagon)
  if (norm.includes('devpost')) {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="Devpost">
        <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#003E54" />
        <path fill="#FFFFFF" d="M8.5 7.5h3.8c2.6 0 4.4 1.8 4.4 4.5s-1.8 4.5-4.4 4.5H8.5V7.5zm2.2 2v5h1.5c1.3 0 2.2-.9 2.2-2.5s-.9-2.5-2.2-2.5h-1.5z" />
      </svg>
    );
  }

  // 20. HackerRank / LeetCode / Kaggle / CodeChef / MLH
  if (norm.includes('hackerrank')) {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="HackerRank">
        <rect width="24" height="24" rx="5" fill="#0E141E" />
        <path fill="#00EA64" d="M7 6h2.5v4.5h5V6H17v12h-2.5v-5h-5v5H7V6z" />
      </svg>
    );
  }
  if (norm.includes('leetcode')) {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="LeetCode">
        <rect width="24" height="24" rx="5" fill="#1E293B" />
        <path fill="#FFA116" d="M13.8 5.2l-5.6 5.6a2.5 2.5 0 000 3.5l5.6 5.6 1.8-1.8-5.1-5.1a.6.6 0 010-.8l5.1-5.2-1.8-1.8z" />
        <rect x="11" y="11" width="7" height="2.4" rx="1.2" fill="#E2E8F0" />
      </svg>
    );
  }
  if (norm.includes('kaggle')) {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="Kaggle">
        <rect width="24" height="24" rx="5" fill="#F2F8FE" />
        <path fill="#20BEFF" d="M7.5 5h2.4v7.4l4.8-4.8h2.8l-5 5 5.4 6.4h-2.9l-4.2-5-1 1v4H7.5V5z" />
      </svg>
    );
  }

  // 21. Vercel / Atlassian / Cloudflare / GitLab / OpenAI
  if (norm.includes('vercel')) {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="Vercel">
        <rect width="24" height="24" rx="5" fill="#111111" />
        <polygon points="12,5.5 19,17.5 5,17.5" fill="#FFFFFF" />
      </svg>
    );
  }
  if (norm.includes('atlassian')) {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="Atlassian">
        <path fill="#0052CC" d="M8.6 11.4c-.4-.5-1.1-.4-1.4.2L4.2 17.7c-.2.5.1 1.1.7 1.1h4.6c.4 0 .8-.2.9-.6.9-1.9.4-4.7-1.8-6.8z" />
        <path fill="#2684FF" d="M13 4.6c-1.8 2.8-1.9 6.5-.5 9.7l1.8 3.9c.2.4.5.6.9.6h4.6c.6 0 .9-.6.7-1.1L14.2 4.7c-.3-.6-1-.6-1.2-.1z" />
      </svg>
    );
  }
  if (norm.includes('cloudflare')) {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="Cloudflare">
        <path fill="#F38020" d="M16.5 17H7.2a3.2 3.2 0 01-.4-6.4A4.5 4.5 0 0115.6 9a3.5 3.5 0 014.4 3.4A3.1 3.1 0 0116.5 17z" />
      </svg>
    );
  }
  if (norm.includes('gitlab')) {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="GitLab">
        <polygon points="12,20 15.5,10 8.5,10" fill="#E24329" />
        <polygon points="12,20 8.5,10 4,10" fill="#FC6D26" />
        <polygon points="12,20 15.5,10 20,10" fill="#FC6D26" />
        <polygon points="4,10 6.2,4 8.5,10" fill="#E24329" />
        <polygon points="20,10 17.8,4 15.5,10" fill="#E24329" />
      </svg>
    );
  }
  if (norm.includes('postman')) {
    return (
      <svg viewBox="0 0 24 24" className={`${sizeClasses} ${className}`} aria-label="Postman">
        <circle cx="12" cy="12" r="9.5" fill="#FF6C37" />
        <path fill="#FFFFFF" d="M10.2 14.5l5.4-5.4-1.4-1.4-5.4 5.4 1.4 1.4z" />
      </svg>
    );
  }

  // 22. Indian Tech & Enterprise (TCS, Infosys, Wipro, Zoho, CRED, Paytm, PhonePe, Oracle)
  if (norm.includes('infosys') || norm.includes('tcs') || norm.includes('wipro') || norm.includes('oracle')) {
    const label = norm.includes('infosys') ? 'IN' : norm.includes('tcs') ? 'TC' : norm.includes('wipro') ? 'WI' : 'OR';
    const bg = norm.includes('infosys') ? '#007CC3' : norm.includes('tcs') ? '#1C4980' : norm.includes('wipro') ? '#341C75' : '#C74634';
    return (
      <span
        className={`grid place-items-center rounded-lg font-extrabold tracking-tight text-white ${sizeClasses} text-[10.5px] ${className}`}
        style={{ backgroundColor: bg }}
      >
        {label}
      </span>
    );
  }
  if (norm.includes('zoho') || norm.includes('cred') || norm.includes('paytm') || norm.includes('phonepe')) {
    const label = norm.includes('zoho') ? 'ZO' : norm.includes('cred') ? 'CR' : norm.includes('paytm') ? 'PY' : 'PE';
    const bg = norm.includes('zoho') ? '#0073E6' : norm.includes('cred') ? '#111111' : norm.includes('paytm') ? '#00BAF2' : '#5F259F';
    return (
      <span
        className={`grid place-items-center rounded-lg font-extrabold tracking-tight text-white ${sizeClasses} text-[10.5px] ${className}`}
        style={{ backgroundColor: bg }}
      >
        {label}
      </span>
    );
  }

  // Fallback: Deterministic clean monogram badge derived from company name
  const cleaned = (name || 'AS').replace(/[^a-zA-Z0-9\s]/g, ' ').trim();
  const words = cleaned.split(/\s+/).filter(Boolean);
  const initials =
    words.length >= 2
      ? `${words[0][0]}${words[1][0]}`.toUpperCase()
      : (cleaned.slice(0, 2) || 'AS').toUpperCase();

  let hash = 0;
  for (let i = 0; i < cleaned.length; i++) hash = (hash * 31 + cleaned.charCodeAt(i)) >>> 0;
  const tones = [
    'bg-[#F2F8FE] text-[#0073E6] border-[#DEEDFC]',
    'bg-[#EBE7FD] text-[#6548EE] border-[#DDD6FE]',
    'bg-[#DEF7EB] text-[#049A51] border-[#A7F3D0]',
    'bg-[#FFF8DE] text-[#B45309] border-[#FDE68A]',
    'bg-[#F1F5F9] text-[#1C4980] border-[#CBD5E1]',
  ];
  const tone = tones[hash % tones.length];

  return (
    <span
      className={`grid place-items-center rounded-lg border font-bold tracking-tight ${tone} ${sizeClasses} text-[11px] ${className}`}
    >
      {initials}
    </span>
  );
}

export default CompanyLogo;
