import { personalInfo } from '../data/portfolioData';

/**
 * Checks whether `public/resume.pdf` exists as an actual PDF file
 * (avoiding Vite SPA HTML fallback false positives) and triggers download.
 */
export async function handleResumeDownload(notify) {
  const { resumeFilePath, resumeDownloadName } = personalInfo;

  try {
    const response = await fetch(resumeFilePath, { method: 'HEAD' });
    const contentType = response.headers.get('content-type') || '';

    if (response.ok && contentType.toLowerCase().includes('pdf')) {
      const link = document.createElement('a');
      link.href = resumeFilePath;
      link.download = resumeDownloadName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      notify?.({
        type: 'success',
        title: 'Resume download started',
        message: `Downloading ${resumeDownloadName}.`,
      });
      return true;
    }
  } catch {
    // Fall through to helpful placeholder notice
  }

  notify?.({
    type: 'info',
    title: 'Resume PDF not added yet',
    message:
      'Place your resume PDF at public/resume.pdf in the project folder to enable instant one-click download.',
  });
  return false;
}
