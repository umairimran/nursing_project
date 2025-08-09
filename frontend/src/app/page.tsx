'use client';

import { useState, useEffect } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import EquipmentSidebar from '@/components/EquipmentSidebar';
import LayoutCanvas from '@/components/LayoutCanvas';
import Header from '@/components/Header';
import { EquipmentType, Procedure, CanvasEquipment } from '@/types';

export default function Home() {
  const [equipmentTypes, setEquipmentTypes] = useState<EquipmentType[]>([]);
  const [procedures, setProcedures] = useState<Procedure[]>([]);
  const [selectedProcedure, setSelectedProcedure] = useState<Procedure | null>(null);
  const [currentEquipment, setCurrentEquipment] = useState<CanvasEquipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch equipment types from backend
  useEffect(() => {
    const fetchEquipmentTypes = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/equipment-types');
        if (!response.ok) {
          throw new Error('Failed to fetch equipment types');
        }
        const data = await response.json();
        setEquipmentTypes(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch equipment types');
      }
    };

    const fetchProcedures = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/procedures');
        if (!response.ok) {
          throw new Error('Failed to fetch procedures');
        }
        const data = await response.json();
        setProcedures(data);
      } catch (err) {
        console.error('Failed to fetch procedures:', err);
      }
    };

    Promise.all([fetchEquipmentTypes(), fetchProcedures()])
      .finally(() => setLoading(false));
  }, []);

  const handleProcedureUpdate = (updatedProcedure: Procedure) => {
    setProcedures(prev => 
      prev.map(p => p.id === updatedProcedure.id ? updatedProcedure : p)
    );
    setSelectedProcedure(updatedProcedure);
  };

  const handleEquipmentUpdate = (equipment: CanvasEquipment[]) => {
    setCurrentEquipment(equipment);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading nursing layout software...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 text-xl mb-4">⚠️</div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Connection Error</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <p className="text-sm text-gray-500">Please ensure the backend server is running on port 3001</p>
        </div>
      </div>
    );
  }

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="min-h-screen bg-gray-50">
        <Header 
          procedures={procedures}
          selectedProcedure={selectedProcedure}
          onProcedureSelect={setSelectedProcedure}
          currentEquipment={currentEquipment}
          onSave={handleProcedureUpdate}
        />
        
        <div className="flex h-[calc(100vh-64px)]">
          <EquipmentSidebar equipmentTypes={equipmentTypes} />
          <LayoutCanvas 
            selectedProcedure={selectedProcedure}
            onProcedureUpdate={handleProcedureUpdate}
            onEquipmentUpdate={handleEquipmentUpdate}
            equipmentTypes={equipmentTypes}
          />
        </div>
      </div>
    </DndProvider>
  );
}
