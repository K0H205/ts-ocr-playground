import { useState } from 'react';
import { createWorker, type Worker } from 'tesseract.js';
import type { OCRProgress, OCRConfig } from '../types/types';

interface UseOCRReturn {
    isProcessing: boolean;
    ocrProgress: OCRProgress;
    extractedText: string;
    performOCR: (file: File, config?: OCRConfig) => Promise<void>;
}

const DEFAULT_CONFIG: OCRConfig = {
    languages: 'jpn+eng',
    psm: 3,
    oem: 3
};

/**
 * Custom hook for OCR processing using Tesseract.js
 */
export function useOCR(): UseOCRReturn {
    const [isProcessing, setIsProcessing] = useState(false);
    const [ocrProgress, setOcrProgress] = useState<OCRProgress>({ status: '', progress: 0 });
    const [extractedText, setExtractedText] = useState<string>('');

    const performOCR = async (file: File, config: OCRConfig = DEFAULT_CONFIG) => {
        setIsProcessing(true);
        setExtractedText('');
        setOcrProgress({ status: '初期化中...', progress: 0 });

        let worker: Worker | null = null;

        try {
            worker = await createWorker(config.languages, 1, {
                logger: (m) => {
                    if (m.status === 'recognizing text') {
                        const percent = Math.round(m.progress * 100);
                        setOcrProgress({ status: 'テキストを認識中...', progress: percent });
                    } else if (m.status === 'loading tesseract core') {
                        setOcrProgress({ status: 'Tesseractを読み込み中...', progress: 0 });
                    } else if (m.status === 'initializing tesseract') {
                        setOcrProgress({ status: '初期化中...', progress: 0 });
                    } else if (m.status === 'loading language traineddata') {
                        setOcrProgress({ status: '言語データを読み込み中...', progress: 0 });
                    } else if (m.status === 'initializing api') {
                        setOcrProgress({ status: 'APIを初期化中...', progress: 0 });
                    }
                },
            });

            // Apply PSM and OEM settings
            if (config.psm !== undefined) {
                await worker.setParameters({
                    tessedit_pageseg_mode: config.psm as any
                });
            }
            if (config.oem !== undefined) {
                await worker.setParameters({
                    tessedit_ocr_engine_mode: config.oem as any
                });
            }

            // Apply custom parameters
            if (config.customParams) {
                const params: Record<string, string> = {};
                for (const [key, value] of Object.entries(config.customParams)) {
                    params[key] = value.toString();
                }
                await worker.setParameters(params);
            }

            const { data: { text, confidence } } = await worker.recognize(file);

            setExtractedText(text.trim() || 'テキストが検出されませんでした。\n別の画像をお試しください。');
            console.log(`OCR信頼度: ${confidence.toFixed(2)}%`);

            await worker.terminate();
        } catch (error) {
            console.error('OCR処理中にエラーが発生しました:', error);
            alert('OCR処理に失敗しました。もう一度お試しください。');
            setExtractedText('');

            if (worker) {
                await worker.terminate();
            }
        } finally {
            setIsProcessing(false);
        }
    };

    return {
        isProcessing,
        ocrProgress,
        extractedText,
        performOCR
    };
}
