---
name: file-uploads
description: Safe file uploads—type/size limits, storage, virus scan hooks, signed URLs. Use when adding uploads.
---

# File Uploads

## Rules
- Allowlist MIME + extension; verify magic bytes when critical
- Size limits; streaming when large
- Store outside web root / object storage
- Signed upload/download URLs
- Never serve user content as trusted HTML
