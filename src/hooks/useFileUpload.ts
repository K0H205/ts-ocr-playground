import { useState } from 'react';
import { validateImageFile, formatFileSize } from '../utils/fileValidator';
import { readImageAsDataURL } from '../utils/fileReader';
import type { FileInfo } from '../types/types';

interface UseFileUploadReturn {
    selectedImage: string | null;
    fileInfo: FileInfo | null;
    handleFileSelect: (file: File) => Promise<void>;
}

/**
 * Custom hook for file upload handling
 */
export function useFileUpload(onFileReady?: (file: File) => void): UseFileUploadReturn {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [fileInfo, setFileInfo] = useState<FileInfo | null>(null);

    const handleFileSelect = async (file: File) => {
        // Validate file
        const validation = validateImageFile(file);
        if (!validation.isValid) {
            alert(validation.error);
            return;
        }

        try {
            // Read and display preview
            const dataURL = await readImageAsDataURL(file);
            setSelectedImage(dataURL);
            setFileInfo({
                name: file.name,
                size: formatFileSize(file.size)
            });

            // Notify parent component that file is ready
            if (onFileReady) {
                onFileReady(file);
            }
        } catch (error) {
            console.error('ファイルの読み込みに失敗しました:', error);
            alert('ファイルの読み込みに失敗しました');
        }
    };

    return {
        selectedImage,
        fileInfo,
        handleFileSelect
    };
}
