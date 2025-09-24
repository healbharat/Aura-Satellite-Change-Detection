// Fix: Add React import to resolve "Cannot find namespace 'React'" error.
import React, { useState, useCallback, RefObject, useEffect } from 'react';
import { Point, AOI } from '../types';

export const useDrawAOI = (
  containerRef: RefObject<HTMLDivElement>,
  onAoiFinalized: (aoi: AOI) => void
) => {
  const [points, setPoints] = useState<Point[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);

  const getMousePos = useCallback((e: MouseEvent): Point | null => {
    if (!containerRef.current) return null;
    const rect = containerRef.current.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  }, [containerRef]);

  const handleMouseDown = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDrawing(true);
    setPoints([]); // Start new drawing
    const pos = getMousePos(e.nativeEvent);
    if (pos) {
      setPoints([pos]);
    }
  }, [getMousePos]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDrawing) return;
    const pos = getMousePos(e);
    if (pos) {
      setPoints(prevPoints => [...prevPoints, pos]);
    }
  }, [isDrawing, getMousePos]);

  const handleMouseUp = useCallback(() => {
    if (isDrawing) {
      setIsDrawing(false);
      if (points.length > 2) {
        // Here you might want to simplify the polygon before finalizing
        onAoiFinalized(points);
      }
    }
  }, [isDrawing, points, onAoiFinalized]);

  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [containerRef, handleMouseMove, handleMouseUp]);

  return { points, handleMouseDown, isDrawing };
};
