
import { LucideIcon } from 'lucide-react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  image: string;
}

export interface StrategyResponse {
  vision: string;
  architecture: string;
}

// Interface for marketing strategy result used in AiStrategyGenerator component
export interface StrategyResult {
  slogan: string;
  howWeHelp: string;
}
