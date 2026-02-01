import type { OCRPreset } from '../types/types';
import { OCR_PRESETS } from '../utils/ocrPresets';

interface OCRSettingsProps {
    selectedPreset: OCRPreset;
    onPresetChange: (preset: OCRPreset) => void;
    disabled?: boolean;
}

/**
 * OCR settings component for selecting presets
 */
export function OCRSettings({ selectedPreset, onPresetChange, disabled }: OCRSettingsProps) {
    const presets = Object.entries(OCR_PRESETS) as [OCRPreset, typeof OCR_PRESETS[OCRPreset]][];

    return (
        <div className="ocr-settings">
            <h3 className="settings-title">OCR設定</h3>
            <div className="preset-grid">
                {presets.map(([key, preset]) => (
                    <button
                        key={key}
                        className={`preset-button ${selectedPreset === key ? 'active' : ''}`}
                        onClick={() => onPresetChange(key)}
                        disabled={disabled}
                        title={preset.description}
                    >
                        <span className="preset-icon">{preset.icon}</span>
                        <span className="preset-name">{preset.name}</span>
                    </button>
                ))}
            </div>
            <p className="preset-description">
                {OCR_PRESETS[selectedPreset].description}
            </p>
        </div>
    );
}
