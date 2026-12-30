# Magrathea OSS — Public Product Portal

Static GitHub Pages product portal for the Magrathea OSS self-hosted suite, published at
[magrathea-oss.github.io](https://magrathea-oss.github.io/).

## Structure & Scope Policy

- **Suite Home (`index.html`)**: user-friendly above-the-fold catalog presenting the six suite products (**Object Storage**, **Git**, **Registry**, **PKI & KMS**, **CI/CD**, and **Identity / OIDC**) in clear everyday language with instant search and use-case filtering. Only **Magrathea Object Storage** currently exposes a direct link to its dedicated product page (`object-storage/`).
- **Magrathea Object Storage (`object-storage/index.html`)**: user-centered product page with interactive device filtering (**macOS**, **Windows**, **Linux**, **Backup & S3 Apps**), copyable connection paths, and a requirements overview covering exclusively:
  1. **S3 Compatible Apps** (*S3 Reactive API Adapter* — `Active`)
  2. **WebDAV Remote Drive** (*WebDAV Reactive API Adapter* — `Active`)
  3. **SMB Local Network Share** (*Samba VFS Gateway Adapter* — `Active`)
  4. **Mac Automatic Backup** (*Apple Time Machine Adapter* — `Active`)
  5. **Sync & Drive** (*Sync Control Adapter · Desktop GUI & CLI* — `...incoming`)
  No internal developer module jargon or unannounced requirements appear on the public portal.

## Local Preview & Validation

```bash
python3 tests/site_contract.py
bash scripts/validate-site.sh
```

Zero external fonts, analytics, trackers, or frontend build steps are used.
