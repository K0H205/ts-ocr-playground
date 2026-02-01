import { copyToClipboard } from '../utils/clipboardUtils';

interface ResultDisplayProps {
    extractedText: string;
    isProcessing: boolean;
}

/**
 * Result display component for OCR extracted text
 */
export function ResultDisplay({ extractedText, isProcessing }: ResultDisplayProps) {
    const handleCopy = async () => {
        try {
            await copyToClipboard(extractedText);
            alert('テキストをコピーしました！');
        } catch (err) {
            alert('テキストのコピーに失敗しました');
        }
    };

    return (
        <div className="card">
            <div className="result-header">
                <h2 className="card-title">抽出結果</h2>
                <button
                    className="btn btn-secondary"
                    onClick={handleCopy}
                    disabled={!extractedText || isProcessing}
                >
                    📋 コピー
                </button>
            </div>

            {extractedText ? (
                <div className="result-container active">
                    <div className="result-text">{extractedText}</div>
                </div>
            ) : (
                <div className="empty-state">
                    <div className="empty-state-icon">📄</div>
                    <p className="empty-state-text">画像をアップロードしてください</p>
                </div>
            )}
        </div>
    );
}
