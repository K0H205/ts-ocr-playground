import type { OCRPreset, OCRPresetInfo } from '../types/types';

/**
 * OCR preset configurations
 * Language is fixed to 'jpn+eng' for all presets
 */
export const OCR_PRESETS: Record<OCRPreset, OCRPresetInfo> = {
    'standard': {
        name: '標準',
        description: 'バランス型 - 一般的な文書に最適',
        icon: '⚖️',
        config: {
            languages: 'jpn+eng',
            psm: 3,  // Fully automatic page segmentation
            oem: 3   // Default OCR Engine mode
        }
    },
    'high-accuracy': {
        name: '高精度',
        description: '精度重視 - 複雑な文書や低品質画像に',
        icon: '🎯',
        config: {
            languages: 'jpn+eng',
            psm: 1,  // Automatic with OSD (Orientation and Script Detection)
            oem: 1   // LSTM neural networks only
        }
    },
    'fast': {
        name: '高速',
        description: '速度重視 - シンプルな文書の高速処理',
        icon: '⚡',
        config: {
            languages: 'jpn+eng',
            psm: 3,  // Fully automatic
            oem: 0   // Legacy engine (faster)
        }
    },
    'single-line': {
        name: '単一行',
        description: '1行のテキスト専用 - 看板や短文に',
        icon: '📏',
        config: {
            languages: 'jpn+eng',
            psm: 7,  // Single text line
            oem: 1   // LSTM for better accuracy
        }
    },
    'numbers-only': {
        name: '数字のみ',
        description: '数字認識専用 - 価格や番号の読み取り',
        icon: '🔢',
        config: {
            languages: 'eng',
            psm: 7,  // Single text line
            oem: 1,  // LSTM
            customParams: {
                tessedit_char_whitelist: '0123456789.,¥$€£'
            }
        }
    }
};

/**
 * Get preset configuration by preset name
 */
export function getPresetConfig(preset: OCRPreset): OCRPresetInfo {
    return OCR_PRESETS[preset];
}

/**
 * Get all available presets
 */
export function getAllPresets(): OCRPresetInfo[] {
    return Object.values(OCR_PRESETS);
}
