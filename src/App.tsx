/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback, useEffect } from 'react';
import { ReactFlow, Background, Controls, Edge, Node, useNodesState, useEdgesState, MarkerType, useReactFlow, ReactFlowProvider } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import dagre from 'dagre';
import { artists, connections, exhibitionsList, Exhibition, Artist, backgroundPaintings } from './data';
import { ArtistNode } from './components/ArtistNode';
import { X, MapPin, Calendar, ExternalLink, Settings, Clock, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const nodeTypes = {
  artist: ArtistNode,
};

const dagreGraph = new dagre.graphlib.Graph();
dagreGraph.setDefaultEdgeLabel(() => ({}));

const nodeWidth = 220;
const nodeHeight = 180;

const getLayoutedElements = (nodes: Node[], edges: Edge[], direction = 'TB') => {
  dagreGraph.setGraph({ rankdir: direction, nodesep: 60, edgesep: 20, ranksep: 80 });

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
  });

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  const newNodes = nodes.map((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    const newNode = {
      ...node,
      position: {
        x: nodeWithPosition.x - nodeWidth / 2,
        y: nodeWithPosition.y - nodeHeight / 2,
      },
    };
    return newNode;
  });

  return { nodes: newNodes, edges };
};

const INTERVAL_OPTIONS = [
  { label: '1 Minute', value: 60 * 1000 },
  { label: '5 Minutes', value: 5 * 60 * 1000 },
  { label: '10 Minutes', value: 10 * 60 * 1000 },
  { label: '30 Minutes', value: 30 * 60 * 1000 },
  { label: '1 Hour', value: 60 * 60 * 1000 },
];

function Flow() {
  const [selectedExhibition, setSelectedExhibition] = useState<Exhibition | null>(null);
  const [selectedArtist, setSelectedArtist] = useState<Artist | null>(null);
  const [bgIndex, setBgIndex] = useState(0);
  const [bgInterval, setBgInterval] = useState(10 * 60 * 1000); // 10 minutes default
  const [showSettings, setShowSettings] = useState(false);
  const { fitView } = useReactFlow();

  const initialNodes: Node[] = artists.map((artist) => ({
    id: artist.id,
    type: 'artist',
    data: { artist, isHighlighted: false, isDimmed: false },
    position: { x: 0, y: 0 },
  }));

  const initialEdges: Edge[] = connections.map((conn, i) => ({
    id: `e-${conn.source}-${conn.target}-${i}`,
    source: conn.source,
    target: conn.target,
    label: conn.label,
    animated: true,
    style: { stroke: '#94a3b8', strokeWidth: 2 },
    labelStyle: { fill: '#64748b', fontWeight: 500, fontSize: 11, fontFamily: 'monospace' },
    labelBgStyle: { fill: '#f8fafc', fillOpacity: 0.8 },
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: '#94a3b8',
    },
  }));

  const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(initialNodes, initialEdges);

  const [nodes, setNodes, onNodesChange] = useNodesState(layoutedNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(layoutedEdges);

  // Background rotation logic
  useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % backgroundPaintings.length);
    }, bgInterval);
    return () => clearInterval(timer);
  }, [bgInterval]);

  useEffect(() => {
    setNodes((nds) =>
      nds.map((node) => {
        const artist = node.data.artist as Artist;
        const isHighlighted = selectedExhibition ? artist.exhibitions.includes(selectedExhibition) : false;
        const isDimmed = selectedExhibition ? !artist.exhibitions.includes(selectedExhibition) : false;
        
        return {
          ...node,
          data: {
            ...node.data,
            isHighlighted,
            isDimmed,
          },
        };
      })
    );
    
    setEdges((eds) => 
      eds.map((edge) => {
        const sourceNode = nodes.find(n => n.id === edge.source);
        const targetNode = nodes.find(n => n.id === edge.target);
        const sourceArtist = sourceNode?.data.artist as Artist;
        const targetArtist = targetNode?.data.artist as Artist;
        
        const isHighlighted = selectedExhibition ? 
          (sourceArtist?.exhibitions.includes(selectedExhibition) && targetArtist?.exhibitions.includes(selectedExhibition)) : false;
        const isDimmed = selectedExhibition ? 
          (!sourceArtist?.exhibitions.includes(selectedExhibition) || !targetArtist?.exhibitions.includes(selectedExhibition)) : false;

        return {
          ...edge,
          style: { 
            stroke: isHighlighted ? '#10b981' : isDimmed ? '#e2e8f0' : '#94a3b8', 
            strokeWidth: isHighlighted ? 3 : 2 
          },
          animated: isHighlighted || !selectedExhibition,
          markerEnd: {
            type: MarkerType.ArrowClosed,
            color: isHighlighted ? '#10b981' : isDimmed ? '#e2e8f0' : '#94a3b8',
          }
        };
      })
    );
  }, [selectedExhibition, setNodes, setEdges]);

  // Dynamically fit view when nodes change or window resizes
  useEffect(() => {
    const timeout = setTimeout(() => {
      fitView({ padding: 0.2, duration: 800 });
    }, 100);
    return () => clearTimeout(timeout);
  }, [nodes.length, fitView]);

  const onNodeClick = useCallback((_: any, node: Node) => {
    setSelectedArtist(node.data.artist as Artist);
  }, []);

  const currentBg = backgroundPaintings[bgIndex];

  return (
    <div className="w-full h-screen bg-slate-900 flex flex-col font-sans relative overflow-hidden">
      {/* Rotating Background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentBg.url}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.25 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2 }}
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${currentBg.url})` }}
        />
      </AnimatePresence>
      
      {/* Background Info Overlay */}
      <div className="absolute bottom-6 left-6 z-10 flex items-center gap-3 bg-black/40 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 text-white/80 shadow-lg">
        <ImageIcon size={18} className="text-white/60" />
        <div className="flex flex-col">
          <span className="text-xs font-medium">{currentBg.title}</span>
          <span className="text-[10px] text-white/50">{currentBg.artist}</span>
        </div>
      </div>

      <header className="bg-white/90 backdrop-blur-md border-b border-slate-200/50 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 z-20 relative shadow-sm">
        <div>
          <h1 className="text-2xl font-serif font-bold text-slate-900">Hudson River School Lineage</h1>
          <p className="text-sm text-slate-600 mt-1">Explore the artistic family tree and exhibition history.</p>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Filter by Exhibition</label>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedExhibition(null)}
                className={`px-3 py-1.5 text-sm rounded-full transition-colors ${!selectedExhibition ? 'bg-slate-800 text-white shadow-md' : 'bg-slate-100/80 text-slate-600 hover:bg-slate-200'}`}
              >
                All
              </button>
              {exhibitionsList.map((exh) => (
                <button
                  key={exh}
                  onClick={() => setSelectedExhibition(exh)}
                  className={`px-3 py-1.5 text-sm rounded-full transition-colors ${selectedExhibition === exh ? 'bg-emerald-600 text-white shadow-md' : 'bg-slate-100/80 text-slate-600 hover:bg-slate-200'}`}
                >
                  {exh}
                </button>
              ))}
            </div>
          </div>

          <div className="relative">
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2.5 rounded-full bg-slate-100/80 text-slate-600 hover:bg-slate-200 transition-colors"
              title="Settings"
            >
              <Settings size={20} />
            </button>

            <AnimatePresence>
              {showSettings && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden z-50"
                >
                  <div className="p-4 border-b border-slate-100 bg-slate-50">
                    <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                      <Clock size={16} className="text-slate-500" />
                      Background Rotation
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">Choose how often the background painting changes.</p>
                  </div>
                  <div className="p-2">
                    {INTERVAL_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => {
                          setBgInterval(opt.value);
                          setShowSettings(false);
                        }}
                        className={`w-full text-left px-4 py-2.5 rounded-lg text-sm transition-colors flex items-center justify-between ${bgInterval === opt.value ? 'bg-emerald-50 text-emerald-700 font-medium' : 'text-slate-600 hover:bg-slate-50'}`}
                      >
                        {opt.label}
                        {bgInterval === opt.value && <div className="w-2 h-2 rounded-full bg-emerald-500" />}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      <div className="flex-1 relative z-10">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodeClick={onNodeClick}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          className="bg-transparent"
          minZoom={0.1}
        >
          <Background color="#cbd5e1" gap={16} className="opacity-50" />
          <Controls className="bg-white/90 backdrop-blur-sm shadow-md border-slate-200 rounded-lg overflow-hidden" />
        </ReactFlow>

        <AnimatePresence>
          {selectedArtist && (
            <motion.div
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 300 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute top-4 right-4 bottom-4 w-80 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-200/50 overflow-hidden flex flex-col z-50"
            >
              <div className="relative h-48 bg-slate-200 shrink-0">
                <img 
                  src={selectedArtist.imageUrl} 
                  alt={selectedArtist.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button 
                  onClick={() => setSelectedArtist(null)}
                  className="absolute top-3 right-3 p-1.5 bg-black/40 hover:bg-black/60 text-white rounded-full backdrop-blur-sm transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
              
              <div className="p-6 flex-1 overflow-y-auto">
                <h2 className="text-2xl font-serif font-bold text-slate-900">{selectedArtist.name}</h2>
                <div className="flex items-center gap-2 text-slate-500 mt-2 mb-4 font-mono text-sm">
                  <Calendar size={14} />
                  <span>{selectedArtist.lifespan}</span>
                </div>
                
                <div className="prose prose-sm prose-slate mb-6">
                  <p className="leading-relaxed">{selectedArtist.bio}</p>
                </div>
                
                <a 
                  href={selectedArtist.wikimediaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium transition-colors mb-6"
                >
                  <ExternalLink size={16} />
                  View Paintings on Wikimedia
                </a>
                
                <div>
                  <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <MapPin size={14} />
                    Exhibitions
                  </h3>
                  <ul className="space-y-2">
                    {selectedArtist.exhibitions.map((exh) => (
                      <li key={exh} className="text-sm text-slate-700 bg-white/50 px-3 py-2 rounded-lg border border-slate-100 flex items-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${selectedExhibition === exh ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                        {exh}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ReactFlowProvider>
      <Flow />
    </ReactFlowProvider>
  );
}
