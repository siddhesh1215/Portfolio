import type {
  BackendApiEnvelope,
  ContactFormPayload,
  ContactSubmitResult,
} from '../types/portfolio';
import { ApiError, apiRequest } from './api';

export async function submitContactForm(
  payload: ContactFormPayload
): Promise<ContactSubmitResult> {
  try {
    const response = await apiRequest<
      BackendApiEnvelope<{ submittedAt: string }>
    >('/api/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    if (response?.success) {
      return {
        success: true,
        message:
          response.message ||
          'Thank you! Your message has been sent successfully.',
        statusCode: 200,
      };
    }

    return {
      success: false,
      message:
        response?.message || 'Unable to send your message. Please try again.',
    };
  } catch (error) {
    if (error instanceof ApiError) {
      return {
        success: false,
        message: error.message,
        statusCode: error.status,
        fieldErrors: error.fieldErrors,
      };
    }

    return {
      success: false,
      message:
        'An unexpected error occurred while sending your message. Please try again or email siddheshkatale1215@gmail.com directly.',
    };
  }
}

export async function checkBackendHealth(): Promise<boolean> {
  try {
    const data = await apiRequest<{ status?: string }>('/api/health', {
      method: 'GET',
    });
    return data?.status === 'UP';
  } catch {
    return false;
  }
}
