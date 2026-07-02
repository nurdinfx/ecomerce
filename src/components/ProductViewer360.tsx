import React, { useState, useRef } from 'react';
import { Product } from '../types';
import { RotateCw, MoveHorizontal, ZoomIn, ZoomOut, Maximize2, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface ProductViewer360Props {
  product: Product;
  onClose: () => void;
}

export default function ProductViewer360({ product, onClose }: ProductViewer360Props) {
  const [currentFrame, setCurrentFrame] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const dragStartRef = useRef(0);

  const images = product.images.length > 0 
    ? product.images 
    : ['https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=1000'];

  const frameCount = images.length;

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStartRef.current = e.clientX;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - dragStartRef.current;
    
    // threshold to switch frame
    if (Math.abs(deltaX) > 25) {
      if (deltaX > 0) {
        setCurrentFrame(prev => (prev + 1) % frameCount);
      } else {
        setCurrentFrame(prev => (prev - 1 + frameCount) % frameCount);
      }
      dragStartRef.current = e.clientX;
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    dragStartRef.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const deltaX = e.touches[0].clientX - dragStartRef.current;
    
    if (Math.abs(deltaX) > 25) {
      if (deltaX > 0) {
        setCurrentFrame(prev => (prev + 1) % frameCount);
      } else {
        setCurrentFrame(prev => (prev - 1 + frameCount) % frameCount);
      }
      dragStartRef.current = e.touches[0].clientX;
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const angle = Math.round((currentFrame / frameCount) * 360);

  return (
    <div className="fixed inset-0 bg-[#020617]/70 backdrop-blur-xl z-50 flex items-center justify-center p-4 overflow-hidden font-sans text-white">
      <div className="w-full max-w-4xl frosted-glass-strong rounded-3xl p-6 relative flex flex-col md:flex-row gap-8 shadow-2xl animate-scaleIn">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-full transition-all text-xs font-semibold px-4 z-10"
        >
          Exit 360° Studio
        </button>

        {/* 360 Viewer Stage */}
        <div className="flex-1 bg-slate-950/80 rounded-2xl border border-slate-800/40 p-4 relative flex flex-col items-center justify-center min-h-[350px]">
          {/* Compass layout rings */}
          <div className="absolute inset-4 rounded-full border border-dashed border-slate-800/20 pointer-events-none flex items-center justify-center">
            <div className="w-2/3 h-2/3 rounded-full border border-dashed border-slate-800/20"></div>
          </div>

          <div 
            className="relative cursor-grab active:cursor-grabbing select-none w-full max-w-[320px] h-[280px] flex items-center justify-center overflow-hidden"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {/* Main Interactive Rotating Image */}
            <img 
              src={images[currentFrame]} 
              alt={`${product.name} frame ${currentFrame}`} 
              className="w-full h-full object-contain pointer-events-none transition-transform duration-100 ease-out"
              style={{ transform: `scale(${zoomLevel})` }}
            />

            {/* Quick angle HUD overlays */}
            <div className="absolute bottom-2 left-2 bg-slate-900/80 border border-slate-800 p-1.5 rounded-lg text-[9px] font-mono text-blue-400">
              FRAME: {currentFrame + 1} / {frameCount}
            </div>
            <div className="absolute bottom-2 right-2 bg-slate-900/80 border border-slate-800 p-1.5 rounded-lg text-[9px] font-mono text-purple-400">
              ROTATION: {angle}°
            </div>
          </div>

          {/* Control tools */}
          <div className="mt-4 flex items-center gap-3 bg-slate-900/60 px-4 py-2 rounded-xl border border-slate-800 text-xs font-mono">
            <button 
              onClick={() => setZoomLevel(prev => Math.max(1, prev - 0.25))}
              className="p-1 hover:text-blue-400 transition-all"
              title="Zoom out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-[10px] text-slate-400">ZOOM: {zoomLevel * 100}%</span>
            <button 
              onClick={() => setZoomLevel(prev => Math.min(2, prev + 0.25))}
              className="p-1 hover:text-blue-400 transition-all"
              title="Zoom in"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <span className="text-slate-600">|</span>
            <div className="flex items-center gap-1 text-[10px] text-slate-300">
              <MoveHorizontal className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
              <span>Swipe / Drag to spin</span>
            </div>
          </div>
        </div>

        {/* Technical Specification and summary panel */}
        <div className="w-full md:w-80 flex flex-col justify-between">
          <div>
            <div className="mb-4">
              <span className="px-2.5 py-0.5 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 text-[10px] font-semibold text-blue-400 rounded-full uppercase tracking-wider block w-fit mb-1.5">
                {product.brand} {product.category}
              </span>
              <h2 className="text-xl font-bold tracking-tight text-white mb-2">{product.name}</h2>
              <p className="text-xs text-slate-400 leading-relaxed">{product.description}</p>
            </div>

            {/* Feature lists */}
            <div className="space-y-2 mb-6">
              <span className="text-[10px] font-mono text-slate-500 uppercase block tracking-wider">HARDWARE SIGNATURE:</span>
              {Object.entries(product.specs).slice(0, 4).map(([key, value]) => (
                <div key={key} className="flex justify-between border-b border-slate-800/50 pb-1.5 text-xs">
                  <span className="text-slate-400">{key}</span>
                  <span className="font-medium text-slate-200 text-right max-w-[160px] truncate">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-800/60">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400">MSRP valuation</span>
              <span className="text-2xl font-bold font-mono text-white">${product.price.toLocaleString()}</span>
            </div>
            
            <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl flex gap-3 items-center">
              <ShieldCheck className="w-5 h-5 text-blue-400 shrink-0" />
              <div>
                <span className="text-[11px] text-white font-bold block">Aero Care Guaranteed</span>
                <span className="text-[9px] text-slate-400 block">3 Years Warranty + Free Premium Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
