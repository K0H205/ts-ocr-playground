/**
 * Copy text to clipboard
 */
export async function copyToClipboard(text: string): Promise<void> {
    try {
        await navigator.clipboard.writeText(text);
    } catch (error) {
        console.error('コピーに失敗しました:', error);
        throw new Error('テキストのコピーに失敗しました');
    }
}
