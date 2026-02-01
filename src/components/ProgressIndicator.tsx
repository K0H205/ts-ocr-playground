import type { OCRProgress } from '../types/types';

interface ProgressIndicatorProps {
    progress: OCRProgress;
}

/**
 * Progress indicator component for OCR processing
 */
export function ProgressIndicator({ progress }: ProgressIndicatorProps) {
    return (
        <div className="progress-container active">
            <div className="progress-label">
                <span>{progress.status}</span>
                <span>{progress.progress}%</span>
            </div>
            <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${progress.progress}%` }}></div>
            </div>
        </div>
    );
}
