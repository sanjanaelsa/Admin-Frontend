export class DownloadDocument {
  id: number;
  title: string;
  fileName: string;
  filePath: string;
  uploadedAt: string;
  uploadedBy?: number | null;

  constructor(init?: Partial<DownloadDocument>) {
    this.id = init?.id ?? 0;
    this.title = init?.title ?? '';
    this.fileName = init?.fileName ?? '';
    this.filePath = init?.filePath ?? '';
    this.uploadedAt = init?.uploadedAt ?? '';
    this.uploadedBy = init?.uploadedBy ?? null;
  }
}

