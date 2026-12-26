---
layout: home
title: Hive CE Docs
titleTemplate: false

hero:
  name: Hive CE
  text: Lightweight, fast key-value database for Dart & Flutter
  tagline: Community Edition of Hive. Pure Dart with zero native dependencies, automatic adapter generation, isolate safety, and built-in AES-256 encryption.
  image:
    src: /assets/favicon.svg
    alt: Hive CE
  actions:
    - theme: brand
      text: Quick Start
      link: /home
    - theme: alt
      text: Migrate from Hive
      link: /migrations/hive_to_hive_ce
    - theme: alt
      text: View on GitHub
      link: https://github.com/IO-Design-Team/hive_ce

features:
  - title: Pure Dart & Cross-Platform
    details: Works everywhere Dart and Flutter run, including mobile, desktop, and web browsers via IndexedDB, with no native binaries to ship.
    link: /more/browser
    linkText: Browser support
  - title: Automatic Type Adapters
    details: Generate adapters for your own models and external package types with @GenerateAdapters, schema tracking, and custom field converters.
    link: /custom-objects/generate_adapters
    linkText: Generate adapters
  - title: Multi-Isolate Safety
    details: Use IsolatedHive for safe concurrent access across multiple isolates without risking box corruption.
    link: /advanced/isolates
    linkText: Learn about isolates
  - title: Built-in AES-256 Encryption
    details: Store sensitive data securely on disk using built-in AES-256 encryption and secure key generation.
    link: /advanced/encrypted_box
    linkText: Encrypted boxes
---
