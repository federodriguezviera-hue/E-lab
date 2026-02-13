
export type ComponentType = 'reagents' | 'description' | 'photos' | 'characterization' | 'structure';

export interface Reagent {
  id: string;
  name: string;
  cas: string;
  mw: number;
  mass: number;
  mmol: number;
  equiv: number;
  volume: number;
  density: number;
}

export interface LabComponent {
  id: string;
  type: ComponentType;
  title?: string;
  content: any;
}

export interface LabPage {
  id: string;
  pageNumber: number;
  title: string;
  createdAt: string;
  components: LabComponent[];
}

export interface UserInfo {
  name: string;
  email: string;
  picture: string;
  accessToken?: string;
}
