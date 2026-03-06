'use client';

'use client';

import { useEffect, useState, useRef } from 'react';
import { useParams } from 'next/navigation';
import ReactPlayer from 'react-player';
import { Play, Pause, Download, Layers } from 'lucide-react';
import { projectsApi, exportsApi } from '@/lib/api';
import { VideoProject, VideoSegment, MotionElement, Platform } from '@mindall/shared';
import Timeline from '@/components/Timeline';
import MotionDesignPanel from '@/components/MotionDesignPanel';
import ExportModal from '@/components/ExportModal';

export default function EditorPage() {
  const params = useParams();
  const projectId = params.id as string;
  const playerRef = useRef<any>(null);

  const [project, setProject] = useState<VideoProject | null>(null);
  const [segments, setSegments] = useState<VideoSegment[]>([]);
  const [motionElements, setMotionElements] = useState<MotionElement[]>([]);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [selectedSegment, setSelectedSegment] = useState<string | null>(null);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showMotionPanel, setShowMotionPanel] = useState(false);

  useEffect(() => {
    loadProject();
  }, [projectId]);

  const loadProject = async () => {
    try {
      const res = await projectsApi.getById(projectId);
      const projectData = res.data as any;
      setProject(projectData);
      setSegments(projectData.segments || []);
      setMotionElements(projectData.motionElements || []);
    } catch (error) {
      console.error('Error loading project:', error);
    }
  };

  const handleAddSegment = async () => {
    if (!project) return;
    
    const newSegment: Partial<VideoSegment> = {
      startTime: currentTime,
      endTime: currentTime + 10,
      order: segments.length,
    };

    try {
      const res = await projectsApi.addSegment(project.id, newSegment);
      setSegments([...segments, res.data]);
    } catch (error) {
      console.error('Error adding segment:', error);
    }
  };

  const handleExport = async (platform: Platform) => {
    if (!project) return;
    
    try {
      await exportsApi.create(project.id, platform);
      setShowExportModal(false);
      alert('Export démarré ! Vérifiez la section Exports pour le statut.');
    } catch (error) {
      console.error('Error exporting:', error);
      alert('Erreur lors de l\'export');
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 p-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">{project?.title || 'Éditeur'}</h1>
          <div className="flex gap-2">
            <button
              onClick={() => setShowMotionPanel(!showMotionPanel)}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg flex items-center gap-2"
            >
              <Layers className="w-4 h-4" />
              Motion Design
            </button>
            <button
              onClick={() => setShowExportModal(true)}
              className="px-4 py-2 bg-primary-600 hover:bg-primary-700 rounded-lg flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Exporter
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Main Editor Area */}
        <div className="flex-1 flex flex-col">
          {/* Video Player */}
          <div className="flex-1 bg-black flex items-center justify-center p-8">
            <div className="relative w-full max-w-4xl">
              <ReactPlayer
                ref={playerRef}
                url={project?.sourceVideoUrl || ''}
                playing={playing}
                controls={false}
                width="100%"
                height="100%"
                onProgress={({ playedSeconds }) => setCurrentTime(playedSeconds)}
              />
              
              {/* Motion Elements Overlay */}
              <div className="absolute inset-0 pointer-events-none">
                {motionElements
                  .filter((el) => {
                    const segment = segments.find((s) => s.id === el.segmentId);
                    if (!segment) return false;
                    const segmentStart = segment.startTime;
                    const elementStart = segmentStart + el.startTime;
                    const elementEnd = elementStart + el.duration;
                    return currentTime >= elementStart && currentTime <= elementEnd;
                  })
                  .map((el) => (
                    <div
                      key={el.id}
                      className="absolute"
                      style={{
                        left: `${el.position.x}%`,
                        top: `${el.position.y}%`,
                        color: el.style.color || '#ffffff',
                        fontSize: `${el.style.fontSize || 24}px`,
                        fontFamily: el.style.fontFamily || 'Arial',
                        opacity: el.style.opacity || 1,
                      }}
                    >
                      {el.content}
                    </div>
                  ))}
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="bg-gray-800 p-4 border-t border-gray-700">
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={() => setPlaying(!playing)}
                className="px-6 py-3 bg-primary-600 hover:bg-primary-700 rounded-lg flex items-center gap-2"
              >
                {playing ? (
                  <Pause className="w-5 h-5" />
                ) : (
                  <Play className="w-5 h-5" />
                )}
              </button>
              <button
                onClick={handleAddSegment}
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg"
              >
                Ajouter segment
              </button>
              <span className="text-gray-400">
                {Math.floor(currentTime)}s / {Math.floor(project?.duration || 0)}s
              </span>
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-gray-800 border-t border-gray-700">
            <Timeline
              segments={segments}
              duration={project?.duration || 0}
              currentTime={currentTime}
              onSeek={(time) => {
                setCurrentTime(time);
                if (playerRef.current) {
                  playerRef.current.seekTo(time);
                }
              }}
              onSelectSegment={setSelectedSegment}
            />
          </div>
        </div>

        {/* Sidebar */}
        {showMotionPanel && (
          <div className="w-80 bg-gray-800 border-l border-gray-700 overflow-y-auto">
            <MotionDesignPanel
              selectedSegment={selectedSegment}
              motionElements={motionElements.filter(
                (el) => el.segmentId === selectedSegment
              )}
              onAddElement={async (element) => {
                if (!selectedSegment) return;
                try {
                  const res = await projectsApi.addMotionElement(
                    selectedSegment,
                    element
                  );
                  setMotionElements([...motionElements, res.data]);
                } catch (error) {
                  console.error('Error adding element:', error);
                }
              }}
            />
          </div>
        )}
      </div>

      {showExportModal && (
        <ExportModal
          onClose={() => setShowExportModal(false)}
          onExport={handleExport}
        />
      )}
    </div>
  );
}
