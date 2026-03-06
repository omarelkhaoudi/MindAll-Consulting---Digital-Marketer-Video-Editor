'use client';

import { useState } from 'react';
import { Type, Image, Layers, X } from 'lucide-react';
import { MotionElement } from '@mindall/shared';

interface MotionDesignPanelProps {
  selectedSegment: string | null;
  motionElements: MotionElement[];
  onAddElement: (element: Partial<MotionElement>) => void;
}

export default function MotionDesignPanel({
  selectedSegment,
  motionElements,
  onAddElement,
}: MotionDesignPanelProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [elementType, setElementType] = useState<'title' | 'subtitle' | 'graphic' | 'overlay'>('title');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const element: Partial<MotionElement> = {
      type: elementType,
      content: formData.get('content') as string,
      position: {
        x: parseFloat(formData.get('x') as string) || 50,
        y: parseFloat(formData.get('y') as string) || 50,
      },
      style: {
        fontSize: parseFloat(formData.get('fontSize') as string) || 24,
        color: formData.get('color') as string || '#ffffff',
        fontFamily: formData.get('fontFamily') as string || 'Arial',
        opacity: parseFloat(formData.get('opacity') as string) || 1,
      },
      startTime: parseFloat(formData.get('startTime') as string) || 0,
      duration: parseFloat(formData.get('duration') as string) || 3,
    };

    onAddElement(element);
    setShowAddForm(false);
  };

  if (!selectedSegment) {
    return (
      <div className="p-4 text-center text-gray-400">
        Sélectionnez un segment sur la timeline
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Motion Design</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 py-2 bg-primary-600 hover:bg-primary-700 rounded-lg"
        >
          {showAddForm ? <X className="w-4 h-4" /> : '+ Ajouter'}
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleSubmit} className="mb-4 space-y-4 bg-gray-700 p-4 rounded-lg">
          <select
            value={elementType}
            onChange={(e) => setElementType(e.target.value as any)}
            className="w-full px-4 py-2 bg-gray-600 rounded-lg"
          >
            <option value="title">Titre</option>
            <option value="subtitle">Sous-titre</option>
            <option value="graphic">Graphique</option>
            <option value="overlay">Overlay</option>
          </select>

          <input
            name="content"
            placeholder="Contenu"
            required
            className="w-full px-4 py-2 bg-gray-600 rounded-lg"
          />

          <div className="grid grid-cols-2 gap-2">
            <input
              name="x"
              type="number"
              placeholder="X (%)"
              defaultValue={50}
              className="w-full px-4 py-2 bg-gray-600 rounded-lg"
            />
            <input
              name="y"
              type="number"
              placeholder="Y (%)"
              defaultValue={50}
              className="w-full px-4 py-2 bg-gray-600 rounded-lg"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <input
              name="fontSize"
              type="number"
              placeholder="Taille police"
              defaultValue={24}
              className="w-full px-4 py-2 bg-gray-600 rounded-lg"
            />
            <input
              name="color"
              type="color"
              defaultValue="#ffffff"
              className="w-full h-10 bg-gray-600 rounded-lg"
            />
          </div>

          <input
            name="fontFamily"
            placeholder="Police (ex: Arial)"
            defaultValue="Arial"
            className="w-full px-4 py-2 bg-gray-600 rounded-lg"
          />

          <div className="grid grid-cols-2 gap-2">
            <input
              name="startTime"
              type="number"
              step="0.1"
              placeholder="Début (s)"
              defaultValue={0}
              className="w-full px-4 py-2 bg-gray-600 rounded-lg"
            />
            <input
              name="duration"
              type="number"
              step="0.1"
              placeholder="Durée (s)"
              defaultValue={3}
              className="w-full px-4 py-2 bg-gray-600 rounded-lg"
            />
          </div>

          <input
            name="opacity"
            type="number"
            step="0.1"
            min="0"
            max="1"
            placeholder="Opacité"
            defaultValue={1}
            className="w-full px-4 py-2 bg-gray-600 rounded-lg"
          />

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="flex-1 px-4 py-2 bg-gray-600 rounded-lg"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-primary-600 rounded-lg"
            >
              Ajouter
            </button>
          </div>
        </form>
      )}

      <div className="space-y-2">
        {motionElements.map((element) => (
          <div
            key={element.id}
            className="bg-gray-700 p-3 rounded-lg flex items-center justify-between"
          >
            <div>
              <div className="flex items-center gap-2">
                {element.type === 'title' && <Type className="w-4 h-4" />}
                {element.type === 'subtitle' && <Type className="w-4 h-4" />}
                {element.type === 'graphic' && <Image className="w-4 h-4" />}
                {element.type === 'overlay' && <Layers className="w-4 h-4" />}
                <span className="font-semibold">{element.type}</span>
              </div>
              <p className="text-sm text-gray-400">{element.content}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
