Feature: User-functional Magrathea OSS product portal and Object Storage connection scope
  The public GitHub Pages portal helps end users discover Magrathea suite products
  and understand how their devices connect to Magrathea Object Storage without
  promotional slogans, developer-internal jargon, or unannounced requirements.

  Scenario: Announce generic suite products on the home page with a direct link only for Object Storage
    Given a visitor opens the suite home page "/"
    Then all six generic Magrathea products are listed above the fold in plain user language
    And visitors can search or filter products by everyday needs
    And "Magrathea Object Storage" exposes the sole direct product site link to "object-storage/"
    And "Magrathea Git", "Magrathea Registry", "Magrathea PKI & KMS", "Magrathea CI/CD", and "Magrathea Identity / OIDC" expose no product site link

  Scenario: Present strictly the three active connection methods and the fourth incoming method on the Object Storage site
    Given a visitor follows the direct link to "/object-storage/"
    Then visitors can filter connection methods by device (macOS, Windows, Linux, or S3 apps)
    And the requirements table lists strictly the four supported access adapters:
      | adapter                      | status      |
      | S3 Reactive API Adapter      | Active      |
      | WebDAV Reactive API Adapter  | Active      |
      | Samba VFS Gateway Adapter    | Active      |
      | Apple Time Machine Adapter   | ...incoming |
    And no internal developer module names or unannounced storage requirements appear

  Scenario: Remain accessible across desktop, mobile, keyboard, reduced-motion, and JavaScript-free modes
    Given a visitor browses "/" and "/object-storage/" across desktop, mobile, keyboard, reduced-motion, or JavaScript-free modes
    Then navigation, device guides, and requirement tables remain reachable without horizontal overflow
