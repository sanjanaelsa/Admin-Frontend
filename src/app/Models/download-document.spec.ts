import { DownloadDocument } from './download-document';

describe('DownloadDocument', () => {
  it('should create an instance with defaults', () => {
    const doc = new DownloadDocument();
    expect(doc).toBeTruthy();
    expect(doc.id).toBe(0);
    expect(doc.title).toBe('');
  });

  it('should assign values via constructor', () => {
    const now = new Date().toISOString();
    const doc = new DownloadDocument({
      id: 1,
      title: 'Test Doc',
      fileName: 'test.pdf',
      filePath: '/docs/test.pdf',
      uploadedAt: now,
      uploadedBy: 10
    });

    expect(doc.title).toBe('Test Doc');
    expect(doc.uploadedAt).toBe(now);
    expect(doc.uploadedBy).toBe(10);
  });
});


