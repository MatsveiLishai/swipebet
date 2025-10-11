// Sport icons using Lucide React
import React from 'react';
import { 
  Circle, 
  CircleDot, 
  Disc, 
  Disc3, 
  Gamepad2, 
  Zap, 
  Target, 
  Trophy,
  Crown,
  Flame
} from 'lucide-react';

const sportIconMap = {
  football: Circle,
  basketball: CircleDot,
  tennis: Disc,
  volleyball: Disc3,
  cs: Gamepad2,
  dota: Gamepad2,
  boxing: Target,
  default: Trophy
};

export const IconSport = ({ sport, className, size = 24, ...props }) => {
  const IconComponent = sportIconMap[sport] || sportIconMap.default;
  
  return (
    <IconComponent 
      className={className} 
      size={size} 
      {...props} 
    />
  );
};

