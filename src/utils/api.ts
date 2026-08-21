// const apiUrl: string = import.meta.env.VITE_API_BASE_URL;

// // ตัวแปร token อยู่ระดับ module - ทุกไฟล์ที่่ import จากที่นี่เห็นค่าเดียวกันเสมอ
// let accessToken: string | null = null;
// let onSessionExpired: (() => void) | null = null;

// export function setAccessToken(token: string | null) {
//     console.log('Setting accessToken:', token);
//     accessToken = token;
// }

// export function onSessionExpire(callback: () => void): void {
//     onSessionExpired = callback;
// }

// async function readResponseBody(res: Response): Promise<unknown> {
//     const clone = res.clone();
//     const contentType = clone.headers.get('content-type') || '';
//     try {
//         if (contentType.includes('application/json')) {
//             return await clone.json();
//         }
//         return await clone.text();
//     } catch (error) {
//         const message = error instanceof Error ? error.message : String(error);
//         return `Unable to read body: ${message}`;
//     }
// }

// interface ApiRequestOptions {
//     method?: string;
//     headers?: Record<string, string>;
//     body?: BodyInit;
// }

// interface ApiResponse<T = unknown> {
//     status: number;
//     body: T;
// }

// interface RefreshResponse {
//     accessToken: string;
// }

// export async function apiRequest<T = unknown>(
//     path: string,
//     options: ApiRequestOptions = {},
// ): Promise<ApiResponse<T>> {
//     const shouldUseAuthHeader = !path.includes('login')
// }