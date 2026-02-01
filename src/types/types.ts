export interface OCRProgress {
    status: string;
    progress: number;
}

export interface FileValidationResult {
    isValid: boolean;
    error?: string;
}

export interface FileInfo {
    name: string;
    size: string; // in KB
}

export type OCRPreset = 'standard' | 'high-accuracy' | 'fast' | 'single-line' | 'numbers-only';

export interface OCRConfig {
    languages: string;
    psm?: number;
    oem?: number;
    customParams?: Record<string, string | number>;
}

export interface OCRPresetInfo {
    name: string;
    description: string;
    icon: string;
    config: OCRConfig;
}

