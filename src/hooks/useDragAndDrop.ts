import { useState } from 'react';

interface UseDragAndDropReturn {
    isDragOver: boolean;
    handleDragOver: (e: React.DragEvent) => void;
    handleDragLeave: () => void;
    handleDrop: (e: React.DragEvent, onFileDrop: (file: File) => void) => void;
}

/**
 * Custom hook for drag and drop functionality
 */
export function useDragAndDrop(): UseDragAndDropReturn {
    const [isDragOver, setIsDragOver] = useState(false);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(true);
    };

    const handleDragLeave = () => {
        setIsDragOver(false);
    };

    const handleDrop = (e: React.DragEvent, onFileDrop: (file: File) => void) => {
        e.preventDefault();
        setIsDragOver(false);

        const files = e.dataTransfer.files;
        if (files.length > 0) {
            onFileDrop(files[0]);
        }
    };

    return {
        isDragOver,
        handleDragOver,
        handleDragLeave,
        handleDrop
    };
}
