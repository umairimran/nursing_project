'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { useDrop, useDrag } from 'react-dnd';
import { CanvasEquipment, EquipmentType, Procedure } from '@/types';
import { 
  Bed, 
  Monitor, 
  Stethoscope, 
  Activity, 
  Package, 
  Truck, 
  Settings,
  RotateCw,
  Trash2,
  DoorOpen
} from 'lucide-react';

interface LayoutCanvasProps {
  selectedProcedure: Procedure | null;
  onProcedureUpdate: (procedure: Procedure) => void;
  onEquipmentUpdate?: (equipment: CanvasEquipment[]) => void;
  equipmentTypes: EquipmentType[];
}

interface DraggableEquipmentProps {
  equipment: CanvasEquipment;
  onSelect: (eq: CanvasEquipment) => void;
  onMove: (id: string, position: { x: number; y: number }) => void;
  onRotate: (id: string) => void;
  onDelete: (id: string) => void;
  isSelected: boolean;
  onDragStart?: (offset: { x: number; y: number }) => void;
}

function DraggableEquipment({ 
  equipment, 
  onSelect, 
  onMove, 
  onRotate, 
  onDelete, 
  isSelected,
  onDragStart
}: DraggableEquipmentProps) {
  const [{ isDragging }, drag] = useDrag({
    type: 'CANVAS_EQUIPMENT',
    item: () => {
      // Calculate drag offset when drag starts
      const rect = document.querySelector('[data-canvas]')?.getBoundingClientRect();
      if (rect && onDragStart) {
        const mouseX = equipment.position.x + (equipment.equipmentType?.width || 50) / 2;
        const mouseY = equipment.position.y + (equipment.equipmentType?.height || 50) / 2;
        const offsetX = mouseX - equipment.position.x;
        const offsetY = mouseY - equipment.position.y;
        onDragStart({ x: offsetX, y: offsetY });
      }
      return { type: 'CANVAS_EQUIPMENT', id: equipment.equipment_id, equipment };
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'bed':
        return <Bed size={16} />;
      case 'monitor':
        return <Monitor size={16} />;
      case 'anesthesia':
        return <Stethoscope size={16} />;
      case 'equipment':
        return <Activity size={16} />;
      case 'table':
        return <Package size={16} />;
      case 'cart':
        return <Truck size={16} />;
      case 'machine':
        return <Settings size={16} />;
      default:
        return <Activity size={16} />;
    }
  };

  return (
    <div
      ref={drag}
      className={`
        absolute cursor-move transition-all duration-200
        ${isSelected ? 'ring-2 ring-blue-500 ring-offset-2 z-10' : 'hover:ring-1 hover:ring-gray-300'}
        ${isDragging ? 'opacity-50' : 'opacity-100'}
        hover:scale-105
      `}
      style={{
        left: equipment.position.x,
        top: equipment.position.y,
        width: equipment.equipmentType.width,
        height: equipment.equipmentType.height,
        transform: `rotate(${equipment.rotation}deg)`,
        transformOrigin: 'center'
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(equipment);
      }}
    >
      <div
        className="w-full h-full rounded-md border-2 flex items-center justify-center relative"
        style={{
          backgroundColor: equipment.equipmentType.color + '20',
          borderColor: equipment.equipmentType.color,
          color: equipment.equipmentType.color
        }}
      >
        {getIcon(equipment.equipmentType.icon)}
        
        {/* Equipment Controls */}
        {isSelected && (
          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 flex space-x-1">
            {equipment.equipmentType.properties.canRotate && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onRotate(equipment.equipment_id);
                }}
                className="p-1 bg-white border border-gray-300 rounded shadow-sm hover:bg-gray-50"
                title="Rotate"
              >
                <RotateCw size={12} />
              </button>
            )}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(equipment.equipment_id);
              }}
              className="p-1 bg-white border border-gray-300 rounded shadow-sm hover:bg-red-50 hover:border-red-300"
              title="Delete"
            >
              <Trash2 size={12} className="text-red-500" />
            </button>
          </div>
        )}
      </div>
      
      {/* Equipment Label */}
      <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-gray-600 bg-white px-1 rounded whitespace-nowrap">
        {equipment.equipmentType.name}
      </div>
    </div>
  );
}

export default function LayoutCanvas({ 
  selectedProcedure, 
  onProcedureUpdate,
  onEquipmentUpdate,
  equipmentTypes
}: LayoutCanvasProps) {
  const [equipment, setEquipment] = useState<CanvasEquipment[]>([]);
  const [selectedEquipment, setSelectedEquipment] = useState<CanvasEquipment | null>(null);
  const [gridSnap, setGridSnap] = useState(true);
  const [gridSize, setGridSize] = useState(10); // Smaller grid for finer control
  const [dragOffset, setDragOffset] = useState<{ x: number; y: number } | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  // Grid snapping function with smaller default grid
  const snapToGrid = (x: number, y: number, size: number = gridSize) => {
    if (!gridSnap) return { x, y };
    return {
      x: Math.round(x / size) * size,
      y: Math.round(y / size) * size
    };
  };

  const [{ isOver }, drop] = useDrop({
    accept: ['EQUIPMENT', 'CANVAS_EQUIPMENT'],
    drop: (item: any, monitor) => {
      const offset = monitor.getClientOffset();
      if (!offset || !canvasRef.current) return;

      const rect = canvasRef.current.getBoundingClientRect();
      let x = offset.x - rect.left;
      let y = offset.y - rect.top;

      // For existing equipment, use relative positioning for precise control
      if (item.type === 'CANVAS_EQUIPMENT') {
        const currentEquipment = equipment.find(eq => eq.equipment_id === item.id);
        if (currentEquipment && dragOffset) {
          // Apply the drag offset for precise positioning
          x = x - dragOffset.x;
          y = y - dragOffset.y;
        }
      }

      // Ensure equipment stays within canvas bounds
      const equipmentWidth = item.type === 'EQUIPMENT' ? item.equipment.width : 50;
      const equipmentHeight = item.type === 'EQUIPMENT' ? item.equipment.height : 50;
      
      x = Math.max(0, Math.min(x, rect.width - equipmentWidth));
      y = Math.max(0, Math.min(y, rect.height - equipmentHeight));

      // Apply grid snapping (but allow fine control when grid is off)
      const snappedPosition = snapToGrid(x, y);
      x = snappedPosition.x;
      y = snappedPosition.y;

      console.log('Drop detected:', { item, x, y });

      if (item.type === 'EQUIPMENT') {
        // New equipment from sidebar
        const newEquipment: CanvasEquipment = {
          equipment_id: `${item.equipment.id}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          position: { x, y },
          rotation: 0,
          properties: {},
          equipmentType: item.equipment
        };
        setEquipment(prev => [...prev, newEquipment]);
        console.log('Added new equipment:', newEquipment);
      } else if (item.type === 'CANVAS_EQUIPMENT') {
        // Moving existing equipment - update position directly
        setEquipment(prev => 
          prev.map(eq => 
            eq.equipment_id === item.id 
              ? { ...eq, position: { x, y } }
              : eq
          )
        );
        console.log('Moved equipment:', item.id, 'to', { x, y });
      }
      
      // Clear drag offset after drop
      setDragOffset(null);
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  const handleEquipmentClick = (eq: CanvasEquipment) => {
    setSelectedEquipment(eq);
  };

  const handleEquipmentMove = useCallback((id: string, newPosition: { x: number; y: number }) => {
    setEquipment(prev => 
      prev.map(eq => 
        eq.equipment_id === id 
          ? { ...eq, position: newPosition }
          : eq
      )
    );
  }, []);

  const handleEquipmentRotate = (id: string) => {
    setEquipment(prev => 
      prev.map(eq => 
        eq.equipment_id === id 
          ? { ...eq, rotation: (eq.rotation + 90) % 360 }
          : eq
      )
    );
  };

  const handleEquipmentDelete = (id: string) => {
    setEquipment(prev => prev.filter(eq => eq.equipment_id !== id));
    setSelectedEquipment(null);
  };

  // Notify parent component when equipment changes
  useEffect(() => {
    onEquipmentUpdate?.(equipment);
  }, [equipment, onEquipmentUpdate]);

  // Load equipment when procedure changes
  useEffect(() => {
    if (selectedProcedure && selectedProcedure.equipment_layout_by_door) {
      const loadedEquipment: CanvasEquipment[] = [];
      let index = 0;
      
      // Load equipment from north_left area
      if (selectedProcedure.equipment_layout_by_door.north_left) {
        selectedProcedure.equipment_layout_by_door.north_left.forEach(eq => {
          // Find the equipment type
          const equipmentType = equipmentTypes.find(et => et.id === eq.equipment_id);
          if (equipmentType) {
            loadedEquipment.push({
              ...eq,
              equipment_id: `${eq.equipment_id}-${Date.now()}-${index++}`, // Ensure unique ID
              equipmentType
            });
          }
        });
      }
      
      // Load equipment from north_right area
      if (selectedProcedure.equipment_layout_by_door.north_right) {
        selectedProcedure.equipment_layout_by_door.north_right.forEach(eq => {
          // Find the equipment type
          const equipmentType = equipmentTypes.find(et => et.id === eq.equipment_id);
          if (equipmentType) {
            loadedEquipment.push({
              ...eq,
              equipment_id: `${eq.equipment_id}-${Date.now()}-${index++}`, // Ensure unique ID
              equipmentType
            });
          }
        });
      }
      
      setEquipment(loadedEquipment);
    } else {
      setEquipment([]);
    }
  }, [selectedProcedure, equipmentTypes]);

  return (
    <div className="flex-1 flex flex-col">
      {/* Canvas Toolbar */}
      <div className="bg-white border-b border-gray-200 px-4 py-2 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h3 className="font-medium text-gray-900">
            {selectedProcedure ? selectedProcedure.name : 'No Procedure Selected'}
          </h3>
          {selectedEquipment && (
            <span className="text-sm text-gray-500">
              Selected: {selectedEquipment.equipmentType.name}
            </span>
          )}

        </div>
        
        <div className="flex items-center space-x-2">
          <button 
            onClick={() => setGridSnap(!gridSnap)}
            className={`px-3 py-1 text-sm rounded transition-colors ${
              gridSnap 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
            title="Toggle grid snapping"
          >
            Grid Snap {gridSnap ? 'ON' : 'OFF'}
          </button>
          {gridSnap && (
            <select
              value={gridSize}
              onChange={(e) => setGridSize(Number(e.target.value))}
              className="px-2 py-1 text-sm border border-gray-300 rounded bg-white"
            >
              <option value={5}>5px Grid</option>
              <option value={10}>10px Grid</option>
              <option value={20}>20px Grid</option>
              <option value={50}>50px Grid</option>
            </select>
          )}
          <button className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200">
            Zoom In
          </button>
          <button className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200">
            Zoom Out
          </button>
          <button className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200">
            Reset View
          </button>
        </div>
      </div>

      {/* Main Canvas */}
      <div className="flex-1 relative overflow-hidden">
        <div
          ref={(node) => {
            drop(node);
            canvasRef.current = node;
          }}
          data-canvas
          className={`
            w-full h-full bg-gray-50 relative
            ${isOver ? 'bg-blue-50' : ''}
          `}
          style={{
            backgroundImage: gridSnap ? `
              linear-gradient(to right, #e5e7eb 1px, transparent 1px),
              linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)
            ` : `
              radial-gradient(circle, #e5e7eb 1px, transparent 1px)
            `,
            backgroundSize: gridSnap ? `${gridSize}px ${gridSize}px` : '20px 20px'
          }}
        >
          {/* Door Visualization */}
          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 flex items-center space-x-2 bg-white border border-gray-300 rounded-lg px-4 py-2 shadow-sm">
            <DoorOpen size={20} className="text-gray-600" />
            <span className="text-sm font-medium text-gray-700">Operating Room Door</span>
          </div>

          {/* Door Area Indicators */}
          <div className="absolute top-16 left-4 right-4 h-20 border-2 border-dashed border-gray-300 bg-gray-100 bg-opacity-30 flex items-center justify-center">
            <div className="text-center">
              <div className="text-xs text-gray-500 mb-1">North Left Area</div>
              <div className="text-xs text-gray-400">Equipment placed here</div>
            </div>
          </div>
          
          <div className="absolute top-16 right-4 w-1/2 h-20 border-2 border-dashed border-gray-300 bg-gray-100 bg-opacity-30 flex items-center justify-center">
            <div className="text-center">
              <div className="text-xs text-gray-500 mb-1">North Right Area</div>
              <div className="text-xs text-gray-400">Equipment placed here</div>
            </div>
          </div>

          {/* Equipment Items */}
          {equipment.map((eq) => (
            <DraggableEquipment
              key={eq.equipment_id}
              equipment={eq}
              onSelect={handleEquipmentClick}
              onMove={handleEquipmentMove}
              onRotate={handleEquipmentRotate}
              onDelete={handleEquipmentDelete}
              isSelected={selectedEquipment?.equipment_id === eq.equipment_id}
              onDragStart={setDragOffset}
            />
          ))}

          {/* Empty State */}
          {equipment.length === 0 && !isOver && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-gray-400 text-6xl mb-4">🏥</div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {selectedProcedure ? 'Start Building Your Layout' : 'Select a Procedure'}
                </h3>
                <p className="text-gray-500 mb-4">
                  {selectedProcedure 
                    ? 'Drag equipment from the sidebar to create your layout'
                    : 'Choose a procedure from the header to begin'
                  }
                </p>
                {selectedProcedure && (
                  <div className="text-sm text-blue-600 bg-blue-50 px-4 py-2 rounded-lg">
                    💡 Tip: After placing equipment, you can drag it around to reposition it!
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Properties Panel */}
      {selectedEquipment && (
        <div className="w-80 bg-white border-l border-gray-200 p-4">
          <h3 className="font-medium text-gray-900 mb-4">Equipment Properties</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <input
                type="text"
                value={selectedEquipment.equipmentType.name}
                readOnly
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Position
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  value={Math.round(selectedEquipment.position.x)}
                  onChange={(e) => {
                    const x = parseInt(e.target.value) || 0;
                    const snappedX = snapToGrid(x, selectedEquipment.position.y).x;
                    handleEquipmentMove(selectedEquipment.equipment_id, {
                      ...selectedEquipment.position,
                      x: snappedX
                    });
                  }}
                  className="px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="X"
                  step={gridSnap ? gridSize : 1}
                />
                <input
                  type="number"
                  value={Math.round(selectedEquipment.position.y)}
                  onChange={(e) => {
                    const y = parseInt(e.target.value) || 0;
                    const snappedY = snapToGrid(selectedEquipment.position.x, y).y;
                    handleEquipmentMove(selectedEquipment.equipment_id, {
                      ...selectedEquipment.position,
                      y: snappedY
                    });
                  }}
                  className="px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="Y"
                  step={gridSnap ? gridSize : 1}
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Rotation
              </label>
              <input
                type="number"
                value={selectedEquipment.rotation}
                onChange={(e) => {
                  const rotation = parseInt(e.target.value) || 0;
                  setEquipment(prev => 
                    prev.map(eq => 
                      eq.equipment_id === selectedEquipment.equipment_id 
                        ? { ...eq, rotation }
                        : eq
                    )
                  );
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                min="0"
                max="360"
                step="90"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Size
              </label>
              <div className="text-sm text-gray-600">
                {selectedEquipment.equipmentType.width} × {selectedEquipment.equipmentType.height}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 