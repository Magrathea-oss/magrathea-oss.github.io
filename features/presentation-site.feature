Feature: User-functional Magrathea OSS product portal and Object Storage connection scope
  The public GitHub Pages portal helps end users discover Magrathea suite products,
  connect their devices to Magrathea Object Storage with step-by-step guides, and
  inspect reproducible reference benchmarks without promotional slogans,
  developer-internal jargon, or unannounced requirements.

  Scenario: Highlight available Object Storage above the fold and list incoming suite products
    Given a visitor opens the suite home page "/"
    Then "Magrathea Object Storage" is featured in the available spotlight with the sole direct product link to "object-storage/"
    And "Magrathea Git", "Magrathea Registry", "Magrathea PKI & KMS", "Magrathea CI/CD", and "Magrathea Identity / OIDC" are listed in the incoming suite roadmap without product links

  Scenario: Present Quick Start, strictly four access methods, interactive walkthroughs, and dedicated sober benchmarks
    Given a visitor follows the direct link to "/object-storage/"
    Then a Quick Start card shows how to run the local server before connecting client devices
    And the supported access table lists strictly the four connection adapters with direct buttons to their step-by-step guides:
      | adapter                      | status      |
      | S3 Reactive API Adapter      | Active      |
      | WebDAV Reactive API Adapter  | Active      |
      | Samba VFS Gateway Adapter    | Active      |
      | Apple Time Machine Adapter   | ...incoming |
    And "/object-storage/benchmarks/" presents reproducible reference measurements citing MinIO's official benchmark documentation
    And no internal developer module names or unannounced storage requirements appear

  Scenario: Remain accessible across desktop, mobile, keyboard, reduced-motion, and JavaScript-free modes
    Given a visitor browses "/", "/object-storage/", and "/object-storage/benchmarks/" across desktop, mobile, keyboard, reduced-motion, or JavaScript-free modes
    Then navigation, scenario guides, and tables remain reachable without horizontal overflow
