# Magrathea OSS — Technical Product Index

Static GitHub Pages directory for the Magrathea OSS infrastructure suite, published at
[magrathea-oss.github.io](https://magrathea-oss.github.io/).

## Structure & Scope Policy

- **Suite Home (`index.html`)**: functional above-the-fold product directory announcing the six generic suite products (**Object Storage**, **Git**, **Registry**, **PKI & KMS**, **CI/CD**, and **Identity / OIDC**) without promotional full-viewport hero posters. Only **Magrathea Object Storage** currently exposes a direct link to its dedicated product page (`object-storage/`).
- **Magrathea Object Storage (`object-storage/index.html`)**: dedicated product page publishing exclusively the inbound protocol adapter requirements over the shared S3 application core:
  1. `ADP-01` — **S3 Reactive API Adapter** (`Active`)
  2. `ADP-02` — **WebDAV Reactive API Adapter** (`Active`)
  3. `ADP-03` — **Samba VFS Gateway Adapter** (`Active`)
  4. `ADP-04` — **Apple Time Machine Adapter** (`...incoming`)
  No other requirements are announced on the public site.

## Local Preview & Validation

```bash
python3 tests/site_contract.py
bash scripts/validate-site.sh
```

Zero external fonts, analytics, trackers, or frontend build steps are used.
