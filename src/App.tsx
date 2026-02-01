import { useState } from 'react';
import { useOCR } from './hooks/useOCR';
import { useFileUpload } from './hooks/useFileUpload';
import { useDragAndDrop } from './hooks/useDragAndDrop';
import { FileUploadArea } from './components/FileUploadArea';
import { ImagePreview } from './components/ImagePreview';
import { ProgressIndicator } from './components/ProgressIndicator';
import { ResultDisplay } from './components/ResultDisplay';
import { OCRSettings } from './components/OCRSettings';
import { getPresetConfig } from './utils/ocrPresets';
import type { OCRPreset } from './types/types';

function App() {
    // OCR preset state
    const [selectedPreset, setSelectedPreset] = useState<OCRPreset>('standard');

    // Custom hooks for business logic
    const { isProcessing, ocrProgress, extractedText, performOCR } = useOCR();

    // Handle file upload and trigger OCR with selected preset
    const handleFileReady = (file: File) => {
        const config = getPresetConfig(selectedPreset).config;
        performOCR(file, config);
    };

    const { selectedImage, fileInfo, handleFileSelect } = useFileUpload(handleFileReady);
    const { isDragOver, handleDragOver, handleDragLeave, handleDrop } = useDragAndDrop();

    return (
        <div className="container">
            <header>
                <h1>📸 OCR アプリケーション</h1>
                <p className="subtitle">画像からテキストを抽出 - ブラウザ完結</p>
            </header>

            <div className="main-content">
                {/* Settings Section */}
                <div className="card">
                    <OCRSettings
                        selectedPreset={selectedPreset}
                        onPresetChange={setSelectedPreset}
                        disabled={isProcessing}
                    />
                </div>

                {/* Upload Section */}
                <div className="card">
                    <h2 className="card-title">画像をアップロード</h2>

                    <FileUploadArea
                        isDragOver={isDragOver}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={(e) => handleDrop(e, handleFileSelect)}
                        onFileSelect={handleFileSelect}
                    />

                    {selectedImage && fileInfo && (
                        <ImagePreview imageUrl={selectedImage} fileInfo={fileInfo} />
                    )}

                    {isProcessing && (
                        <ProgressIndicator progress={ocrProgress} />
                    )}
                </div>

                {/* Result Section */}
                <ResultDisplay extractedText={extractedText} isProcessing={isProcessing} />
            </div>

            <footer>
                <p>
                    Powered by{' '}
                    <a href="https://tesseract.projectnaptha.com/" target="_blank" rel="noopener">
                        Tesseract.js
                    </a>
                </p>
            </footer>
        </div>
    );
}

export default App;
