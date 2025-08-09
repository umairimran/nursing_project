export interface Position {
  x: number;
  y: number;
}

export interface EquipmentProperties {
  bedAngle?: number;
  anesthesiaSettings?: Record<string, any>;
  monitorSettings?: Record<string, any>;
}

export interface EquipmentLayout {
  equipment_id: string;
  position: Position;
  rotation: number;
  properties: EquipmentProperties;
}

export interface DoorLayout {
  north_left: EquipmentLayout[];
  north_right: EquipmentLayout[];
}

export interface EquipmentType {
  id: string;
  name: string;
  category: 'bed' | 'anesthesia' | 'monitor' | 'equipment' | 'table' | 'cart' | 'machine';
  properties: {
    canRotate: boolean;
    isAnesthesia: boolean;
    isBed: boolean;
  };
  icon: string;
  color: string;
  width: number;
  height: number;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Procedure {
  id: string;
  name: string;
  equipment_layout_by_door: DoorLayout;
  createdAt: string;
  updatedAt: string;
}

export interface CanvasEquipment extends EquipmentLayout {
  equipmentType: EquipmentType;
} 