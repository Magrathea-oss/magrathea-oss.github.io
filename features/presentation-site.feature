Feature: Protocol-centric Magrathea OSS portal, dedicated protocol scenario pages, and reference benchmarks
  The public GitHub Pages portal highlights Magrathea Object Storage's multi-protocol
  architecture over a single S3 core, dedicates an interactive scenario page to each
  protocol, and documents reproducible reference benchmarks without promotional hype,
  internal developer module identifiers, or unannounced storage engine features.

  Scenario: Highlight multi-protocol Object Storage on the home page and list standalone suite services
    Given a visitor opens the suite home page "/"
    Then "Magrathea Object Storage" is featured above the fold with the sole direct product link to "object-storage/"
    And "Magrathea Git", "Magrathea Registry", "Magrathea PKI & KMS", "Magrathea CI/CD", and "Magrathea Identity / OIDC" are listed in the incoming suite roadmap without product links

  Scenario: Emphasize protocols on Object Storage and route each protocol to its dedicated scenarios page
    Given a visitor opens "/object-storage/"
    Then the protocol directory and 1:1 namespace matrix present the three active protocols and two incoming protocol extensions:
      | protocol                     | adapter                                      | status      | route          |
      | S3 Protocol                  | S3 Reactive API Adapter                      | Active      | s3/            |
      | SMB / CIFS Protocol          | Samba VFS Gateway Adapter                    | Active      | smb/           |
      | WebDAV Protocol              | WebDAV Reactive API Adapter                  | Active      | webdav/        |
      | Apple Time Machine           | Apple Time Machine Adapter                   | ...incoming | time-machine/  |
      | Sync & Drive                 | Sync Control Adapter · Desktop GUI & CLI     | ...incoming | sync/          |
    And each protocol opens its dedicated page with step-synchronized visual previews and copyable commands
    And "/object-storage/benchmarks/" presents reproducible reference measurements citing MinIO's official benchmark documentation

  Scenario: Remain accessible across desktop, mobile, keyboard, reduced-motion, and JavaScript-free modes
    Given a visitor browses "/", "/object-storage/", protocol scenario pages, and "/object-storage/benchmarks/" across desktop, mobile, keyboard, reduced-motion, or JavaScript-free modes
    Then navigation, protocol switchers, walkthrough steps, and tables remain reachable without horizontal overflow
