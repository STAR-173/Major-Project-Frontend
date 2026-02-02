import { notify } from "./toast";

/**
 * Wraps an API call with standardized error handling and logging.
 * Automatically triggers a Network Error toast with Retry action on failure.
 * 
 * @param apiCallFn A function that returns a Promise (the API call)
 * @param errorMessage Optional custom error log message
 * @returns The result of the API call, or null if failed
 */
export async function safeApiCall<T>(
    apiCallFn: () => Promise<T>,
    errorMessage: string = "API Call Failed"
): Promise<T | null> {
    try {
        return await apiCallFn();
    } catch (error) {
        console.error(`[API Error] ${errorMessage}:`, error);

        // Trigger Network Error Toast with Retry
        // We wrap the retry in safeApiCall again recursively to maintain protection
        const handleRetry = () => {
            console.log(`[Retry] Retrying: ${errorMessage}`);
            safeApiCall(apiCallFn, errorMessage);
        };

        notify.networkError(handleRetry);
        return null;
    }
}
