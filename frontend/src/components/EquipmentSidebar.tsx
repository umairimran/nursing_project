'use client';

import { useDrag } from 'react-dnd';
import { EquipmentType } from '@/types';
import { 
  Bed, 
  Monitor, 
  Stethoscope, 
  Activity, 
  Package, 
  Truck, 
  Settings 
} from 'lucide-react';

interface EquipmentSidebarProps {
  equipmentTypes: EquipmentType[];
  onEquipmentSelect?: (equipment: EquipmentType) => void;
}

interface DraggableEquipmentProps {
  equipment: EquipmentType;
  onSelect?: (equipment: EquipmentType) => void;
}

function DraggableEquipment({ equipment, onSelect }: DraggableEquipmentProps) {
  const [{ isDragging }, drag] = useDrag({
    type: 'EQUIPMENT',
    item: { type: 'EQUIPMENT', equipment },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'bed':
        return <Bed size={20} />;
      case 'monitor':
        return <Monitor size={20} />;
      case 'anesthesia':
        return <Stethoscope size={20} />;
      case 'equipment':
        return <Activity size={20} />;
      case 'table':
        return <Package size={20} />;
      case 'cart':
        return <Truck size={20} />;
      case 'machine':
        return <Settings size={20} />;
      default:
        return <Activity size={20} />;
    }
  };

  return (
    <div
      ref={drag}
      className={`
        flex items-center space-x-3 p-3 rounded-lg border-2 border-dashed border-gray-300 
        bg-white cursor-move hover:border-blue-400 hover:bg-blue-50 transition-all
        ${isDragging ? 'opacity-50' : 'opacity-100'}
      `}
      style={{ borderColor: equipment.color }}
      onClick={() => onSelect?.(equipment)}
    >
      <div 
        className="p-2 rounded-md"
        style={{ backgroundColor: equipment.color + '20' }}
      >
        <div style={{ color: equipment.color }}>
          {getIcon(equipment.icon)}
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-sm text-gray-900 truncate">
          {equipment.name}
        </h4>
        <p className="text-xs text-gray-500 capitalize">
          {equipment.category}
        </p>
        <p className="text-xs text-gray-400">
          {equipment.width}×{equipment.height}
        </p>
      </div>
    </div>
  );
}

export default function EquipmentSidebar({ equipmentTypes, onEquipmentSelect }: EquipmentSidebarProps) {
  const categories = ['bed', 'anesthesia', 'monitor', 'equipment', 'table', 'cart', 'machine'];
  
  const groupedEquipment = categories.reduce((acc, category) => {
    acc[category] = equipmentTypes.filter(eq => eq.category === category);
    return acc;
  }, {} as Record<string, EquipmentType[]>);

  return (
    <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Equipment Library
        </h2>
        
        <div className="space-y-6">
          {categories.map((category) => {
            const equipment = groupedEquipment[category];
            if (equipment.length === 0) return null;
            
            return (
              <div key={category}>
                <h3 className="text-sm font-medium text-gray-700 mb-3 capitalize">
                  {category} ({equipment.length})
                </h3>
                <div className="space-y-2">
                  {equipment.map((equipmentType) => (
                    <DraggableEquipment 
                      key={equipmentType.id} 
                      equipment={equipmentType}
                      onSelect={onEquipmentSelect}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        
        {equipmentTypes.length === 0 && (
          <div className="text-center py-8">
            <div className="text-gray-400 mb-2">📦</div>
            <p className="text-sm text-gray-500">No equipment available</p>
            <p className="text-xs text-gray-400">Add equipment types to get started</p>
          </div>
        )}
      </div>
    </div>
  );
} 