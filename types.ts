export enum VisaType {
  STUDENT = 'Student',
  SKILLED_WORKER = 'Skilled Worker',
  UNSKILLED_WORKER = 'Unskilled Worker',
  TOURIST = 'Tourist'
}

export interface UserSelection {
  destination: string;
  visaType: VisaType | null;
  additionalInfo: string;
}

export interface RoadmapStep {
  id: number;
  title: string;
  description: string;
  actionLabel?: string;
  actionUrl?: string;
  estimatedCost?: string;
}

export interface RoadmapData {
  markdownContent: string;
  steps: RoadmapStep[];
  groundingLinks?: { title: string; uri: string }[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
