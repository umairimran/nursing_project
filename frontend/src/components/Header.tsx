'use client';

import { useState } from 'react';
import { Plus, Save, Settings } from 'lucide-react';
import { Procedure, CanvasEquipment } from '@/types';

interface HeaderProps {
  procedures: Procedure[];
  selectedProcedure: Procedure | null;
  onProcedureSelect: (procedure: Procedure | null) => void;
  currentEquipment?: CanvasEquipment[];
  onSave?: (procedure: Procedure) => void;
}

export default function Header({ 
  procedures, 
  selectedProcedure, 
  onProcedureSelect, 
  currentEquipment = [],
  onSave 
}: HeaderProps) {
  const [showNewProcedureModal, setShowNewProcedureModal] = useState(false);
  const [newProcedureName, setNewProcedureName] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleCreateProcedure = async () => {
    if (!newProcedureName.trim()) return;

    try {
      const response = await fetch('http://localhost:3001/api/procedures', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: Date.now().toString(),
          name: newProcedureName,
          equipment_layout_by_door: {
            north_left: [],
            north_right: []
          }
        }),
      });

      if (response.ok) {
        const newProcedure = await response.json();
        onProcedureSelect(newProcedure);
        setNewProcedureName('');
        setShowNewProcedureModal(false);
      }
    } catch (error) {
      console.error('Failed to create procedure:', error);
    }
  };

  const handleSaveProcedure = async () => {
    if (!selectedProcedure || !currentEquipment) {
      alert('Please select a procedure and add some equipment before saving.');
      return;
    }

    setIsSaving(true);
    try {
      // Convert canvas equipment to the format expected by the backend
      const equipmentLayout = currentEquipment.map(eq => {
        // Extract original equipment ID from the unique canvas ID
        // Format: originalId-timestamp-index -> we want originalId
        const originalEquipmentId = eq.equipment_id.split('-')[0];
        
        return {
          equipment_id: originalEquipmentId,
          position: eq.position,
          rotation: eq.rotation,
          properties: eq.properties
        };
      });

      // For now, put all equipment in north_left area
      // You can implement logic to determine which area based on position
      const updatedProcedure = {
        ...selectedProcedure,
        equipment_layout_by_door: {
          north_left: equipmentLayout,
          north_right: []
        }
      };

      const response = await fetch(`http://localhost:3001/api/procedures/${selectedProcedure.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedProcedure),
      });

      if (response.ok) {
        const savedProcedure = await response.json();
        onProcedureSelect(savedProcedure);
        onSave?.(savedProcedure);
        alert('Procedure saved successfully!');
      } else {
        throw new Error('Failed to save procedure');
      }
    } catch (error) {
      console.error('Failed to save procedure:', error);
      alert('Failed to save procedure. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <h1 className="text-xl font-semibold text-gray-900">
            Nursing Layout Software
          </h1>
          
          <div className="flex items-center space-x-4">
            <label className="text-sm font-medium text-gray-700">Procedure:</label>
            <select
              value={selectedProcedure?.id || ''}
              onChange={(e) => {
                const procedure = procedures.find(p => p.id === e.target.value);
                onProcedureSelect(procedure || null);
              }}
              className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select a procedure...</option>
              {procedures.map((procedure) => (
                <option key={procedure.id} value={procedure.id}>
                  {procedure.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowNewProcedureModal(true)}
            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            <Plus size={16} />
            <span>New Procedure</span>
          </button>
          
          <button 
            onClick={handleSaveProcedure}
            disabled={!selectedProcedure || isSaving}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
              selectedProcedure && !isSaving
                ? 'bg-green-600 text-white hover:bg-green-700'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
          >
            <Save size={16} />
            <span>{isSaving ? 'Saving...' : 'Save'}</span>
          </button>
          
          <button className="flex items-center space-x-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-200 transition-colors">
            <Settings size={16} />
            <span>Settings</span>
          </button>
        </div>
      </div>

      {/* New Procedure Modal */}
      {showNewProcedureModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96">
            <h3 className="text-lg font-semibold mb-4">Create New Procedure</h3>
            <input
              type="text"
              value={newProcedureName}
              onChange={(e) => setNewProcedureName(e.target.value)}
              placeholder="Enter procedure name..."
              className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              onKeyPress={(e) => e.key === 'Enter' && handleCreateProcedure()}
            />
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowNewProcedureModal(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateProcedure}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
} 