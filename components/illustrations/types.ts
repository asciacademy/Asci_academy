import type React from 'react';

export interface IllustrationProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
  animated?: boolean;
  className?: string;
}
