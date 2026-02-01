import type { FileValidationResult } from '../types/types';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

/**
 * Validate if the file is a valid image and within size limits
 */
export function validateImageFile(file: File): FileValidationResult {
    // Validate file type
    if (!file.type.startsWith('image/')) {
        return {
            isValid: false,
            error: '画像ファイルを選択してください'
        };
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
        return {
            isValid: false,
            error: 'ファイルサイズは10MB以下にしてください'
        };
    }

    return { isValid: true };
}

/**
 * Format file size to KB with 2 decimal places
 */
export function formatFileSize(bytes: number): string {
    return (bytes / 1024).toFixed(2);
}
