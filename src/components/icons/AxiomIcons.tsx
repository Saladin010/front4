import { cn } from '@/lib/cn';

interface IconProps {
  className?: string;
}

/**
 * Exact AXM logo + wordmark extracted from Navbar (svg10943085577, 66x18).
 */
export function AxmLogoSvg({ className }: IconProps) {
  return (
    <svg viewBox="0 0 66 18" fill="none" aria-label="AXM" className={cn('h-[18px] w-[66px]', className)}>
      <path
        d="M 0 6.462 L 0 9.089 L 3.475 12.231 L 0 15.374 L 0 18 L 2.919 18 L 9.296 12.231 L 2.919 6.462 Z M 8.065 8.525 L 10.527 8.525 L 15.673 3.869 L 15.673 1.243 L 12.756 1.243 L 9.296 4.371 L 5.835 1.243 L 2.919 1.243 L 2.919 3.869 Z M 2.919 0 L 0.032 0 L 0.032 3.853 L 2.919 1.243 Z M 18.591 6.462 L 15.672 6.462 L 9.296 12.231 L 15.672 18 L 18.591 18 L 18.591 15.374 L 15.117 12.231 L 18.591 9.089 Z"
        fill="currentColor"
      />
      <path
        d="M 18.559 0 L 15.672 0 L 15.672 1.243 L 18.559 3.853 Z M 5.786 18 L 12.806 18 L 9.296 14.826 Z M 11.287 0 L 7.305 0 L 9.296 1.801 L 11.287 0 Z M 23.49 18 L 26.301 0.285 L 32.601 0.285 L 35.462 18 L 31.07 18 L 29.765 6.069 L 29.539 3.833 L 29.363 3.833 L 29.163 6.069 L 27.883 18 Z M 27.832 15.084 L 28.184 11.682 L 30.719 11.682 L 31.095 15.084 L 27.833 15.084 Z M 37.196 18 L 39.982 8.839 L 37.347 0.285 L 41.914 0.285 L 42.743 4.514 L 43.044 6.579 L 43.194 6.579 L 43.546 4.513 L 44.424 0.285 L 48.892 0.285 L 46.257 8.718 L 49.017 18 L 44.449 18 L 43.471 13.359 L 43.119 11.318 L 42.994 11.318 L 42.617 13.358 L 41.638 18 Z M 51.232 18 L 51.232 0.285 L 57.633 0.285 L 58.285 6.676 L 58.511 10.758 L 58.687 10.758 L 58.888 6.676 L 59.54 0.285 L 65.991 0.285 L 65.991 18 L 61.749 18 L 61.749 9.811 L 61.899 5.048 L 61.724 5.048 L 60.971 11.318 L 60.017 18 L 57.206 18 L 56.252 11.318 L 55.575 5.291 L 55.399 5.291 L 55.474 9.811 L 55.474 18 Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Geometric AXM monogram emblem (extracted from Footer banner 48x48 mark).
 */
export function AxmEmblemSvg({ className }: IconProps) {
  return (
    <svg viewBox="0 0 19 18" fill="none" aria-hidden="true" className={cn('h-10 w-10', className)}>
      <path
        d="M 0 6.462 L 0 9.089 L 3.475 12.231 L 0 15.374 L 0 18 L 2.919 18 L 9.296 12.231 L 2.919 6.462 Z M 8.065 8.525 L 10.527 8.525 L 15.673 3.869 L 15.673 1.243 L 12.756 1.243 L 9.296 4.371 L 5.835 1.243 L 2.919 1.243 L 2.919 3.869 Z M 2.919 0 L 0.032 0 L 0.032 3.853 L 2.919 1.243 Z M 18.591 6.462 L 15.672 6.462 L 9.296 12.231 L 15.672 18 L 18.591 18 L 18.591 15.374 L 15.117 12.231 L 18.591 9.089 Z M 18.559 0 L 15.672 0 L 15.672 1.243 L 18.559 3.853 Z M 5.786 18 L 12.806 18 L 9.296 14.826 Z M 11.287 0 L 7.305 0 L 9.296 1.801 L 11.287 0 Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SearchIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={cn('h-5 w-5', className)}>
      <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.75" />
      <path d="M13.2 13.2L17 17" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Exact Account icon extracted from Navbar (svg12240140330, 20x20).
 */
export function AccountIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={cn('h-5 w-5', className)}>
      <path
        d="M 14.75 1.688 L 5.25 1.688 L 5.25 5.646 C 5.25 8.269 7.377 10.396 10 10.396 C 12.623 10.396 14.75 8.269 14.75 5.646 Z M 10 11.979 C 7.243 11.975 4.528 12.66 2.103 13.971 L 1.688 14.196 L 1.688 18.313 L 18.313 18.313 L 18.313 14.196 L 17.897 13.971 C 15.472 12.66 12.757 11.976 10 11.98 Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Exact Bag icon extracted from Navbar (svg10718606145, 20x20).
 */
export function BagIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={cn('h-5 w-5', className)}>
      <path
        d="M 6.408 6.047 C 6.408 4.686 7.257 3.471 8.534 3.002 C 9.811 2.533 11.244 2.91 12.125 3.947 L 12.214 3.626 L 13.997 3.853 C 12.981 1.84 10.717 0.789 8.525 1.311 C 6.332 1.833 4.786 3.793 4.787 6.047 L 4.787 7.06 L 2.642 7.06 L 0.833 18.819 L 18.471 18.819 L 17.49 12.444 L 14.935 14.142 L 10.955 8.15 L 11.258 7.06 L 6.408 7.06 Z M 13.104 4.965 L 12.276 7.94 L 15.276 12.455 L 19.167 9.87 L 16.167 5.355 Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Exact Instagram icon extracted from Follow Us gallery cards (svg11747198769, 48x48).
 */
export function InstagramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={cn('h-12 w-12', className)}>
      <path
        d="M 14 44 C 8.477 44 4 39.523 4 34 L 4 14 C 4 8.477 8.477 4 14 4 L 34 4 C 39.523 4 44 8.477 44 14 L 44 34 C 44 39.523 39.523 44 34 44 Z"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 32 22.74 C 32.506 26.154 30.766 29.508 27.683 31.059 C 24.6 32.611 20.87 32.011 18.43 29.57 C 15.989 27.13 15.389 23.4 16.941 20.317 C 18.492 17.234 21.846 15.494 25.26 16 C 28.746 16.517 31.483 19.254 32 22.74 Z M 35 13 L 35.02 13"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
