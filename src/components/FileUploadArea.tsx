import { useRef } from 'react';

interface FileUploadAreaProps {
    isDragOver: boolean;
    onDragOver: (e: React.DragEvent) => void;
    onDragLeave: () => void;
    onDrop: (e: React.DragEvent) => void;
    onFileSelect: (file: File) => void;
}

/**
 * File upload area component with drag and drop support
 */
export function FileUploadArea({
    isDragOver,
    onDragOver,
    onDragLeave,
    onDrop,
    onFileSelect
}: FileUploadAreaProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);

    return (
        <div
            className={`upload-area ${isDragOver ? 'dragover' : ''}`}
            onClick={() => fileInputRef.current?.click()}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
        >
            <div className="upload-content">
                <div className="upload-icon">📁</div>
                <p className="upload-text">クリックまたはドラッグ&ドロップ</p>
                <p className="upload-hint">JPG, PNG, GIF (最大 10MB)</p>
            </div>
            <input
                ref={fileInputRef}
                type="file"
                id="fileInput"
                accept="image/*"
                onChange={(e) => e.target.files?.[0] && onFileSelect(e.target.files[0])}
                style={{ display: 'none' }}
            />
        </div>
    );
}
