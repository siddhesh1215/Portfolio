import { personalInfo } from '../data/portfolio';

type NotifyFn = (
  title: string,
  description?: string,
  variant?: 'info' | 'success'
) => void;

/**
 * Verifies the actual PDF exists and is non-empty (not an SPA HTML fallback)
 * before triggering a browser download with the exact requested filename.
 */
export async function handleResumeDownload(showToast: NotifyFn): Promise<void> {
  const { resumeUrl, resumeDownloadFilename } = personalInfo;

  try {
    const response = await fetch(resumeUrl, { cache: 'no-store' });
    const contentType = response.headers.get('content-type') ?? '';

    if (!response.ok || contentType.includes('text/html')) {
      showToast(
        'Resume PDF missing',
        'Please place your actual PDF at public/resume/Siddhesh-Katale-Resume.pdf and try again.',
        'info'
      );
      return;
    }

    const blob = await response.blob();
    if (blob.size === 0 || (blob.type && !blob.type.includes('pdf'))) {
      showToast(
        'Resume PDF unavailable',
        'The file at public/resume/Siddhesh-Katale-Resume.pdf appears empty or invalid.',
        'info'
      );
      return;
    }

    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = resumeDownloadFilename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);

    showToast('Resume download started', resumeDownloadFilename, 'success');
  } catch {
    showToast(
      'Unable to download resume',
      'Check that public/resume/Siddhesh-Katale-Resume.pdf exists and the dev server is running.',
      'info'
    );
  }
}
