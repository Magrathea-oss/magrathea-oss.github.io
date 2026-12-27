Feature: Functional Magrathea OSS technical directory and Object Storage adapter scope
  The public GitHub Pages site acts as a sober, functional engineering directory
  without promotional hero posters or unannounced product requirements.

  Scenario: Announce generic suite products on the home page with a direct link only for Object Storage
    Given a visitor opens the suite home page "/"
    Then all six generic Magrathea products are listed above the fold without full-screen marketing heroes
    And "Magrathea Object Storage" exposes the sole direct product site link to "object-storage/"
    And "Magrathea Git", "Magrathea Registry", "Magrathea PKI & KMS", "Magrathea CI/CD", and "Magrathea Identity / OIDC" expose no product site link

  Scenario: Present strictly the three active adapters and the fourth incoming adapter on the Object Storage site
    Given a visitor follows the direct link to "/object-storage/"
    Then the requirements table lists exactly four inbound protocol adapters:
      | id     | adapter                      | status      |
      | ADP-01 | S3 Reactive API Adapter      | Active      |
      | ADP-02 | WebDAV Reactive API Adapter  | Active      |
      | ADP-03 | Samba VFS Gateway Adapter    | Active      |
      | ADP-04 | Apple Time Machine Adapter   | ...incoming |
    And no other storage engine, clustering, encryption, or administrative requirement is announced

  Scenario: Remain accessible across desktop, mobile, keyboard, reduced-motion, and JavaScript-free modes
    Given a visitor browses "/" and "/object-storage/" across desktop, mobile, keyboard, reduced-motion, or JavaScript-free modes
    Then navigation and requirement tables remain reachable without horizontal overflow
