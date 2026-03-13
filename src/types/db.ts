export type Tag = 'BCI' | 'HCI' | 'AI' | 'Robotics' | 'Driving' | 'Clinical Research' | 'Other';

export interface Organization {
  id: string;
  name: string;
  city: string;
  type: 'company' | 'institution';
  tags: Tag[];
  lat?: number;
  lng?: number;
}
