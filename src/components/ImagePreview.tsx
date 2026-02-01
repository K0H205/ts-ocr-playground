import type { FileInfo } from '../types/types';

interface ImagePreviewProps {
    imageUrl: string;
    fileInfo: FileInfo;
}

/**
 * Image preview component
 */
export function ImagePreview({ imageUrl, fileInfo }: ImagePreviewProps) {
    return (
        <div className="preview-container active">
            <img src={imageUrl} className="image-preview" alt="プレビュー" />
            <p className="file-info">{fileInfo.name} ({fileInfo.size} KB)</p>
        </div>
    );
}
