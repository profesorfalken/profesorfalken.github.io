---
name: "jHardware"
tagline: "Read CPU, memory, BIOS, disks, displays and batteries as typed Java objects."
description: "jHardware is an Apache-2.0 Java library that exposes hardware details as typed Java objects on Windows and Linux. Java 8+, available on Maven Central."
order: 3
accent: "coral"
icon: "chip"
platforms:
  - "Windows"
  - "Linux"
java: "8+"
license: "Apache-2.0"
groupId: "org.jhardware"
artifactId: "jHardware"
repo: "https://github.com/profesorfalken/jHardware"
docs: "https://javadoc.io/doc/org.jhardware/jHardware"
maven: "https://central.sonatype.com/artifact/org.jhardware/jHardware"
issues: "https://github.com/profesorfalken/jHardware/issues"
releases: "https://github.com/profesorfalken/jHardware/releases"
standalone: false
jarNote: "The plain JAR needs WMI4Java, jSensors, jPowerShell and SLF4J."
releaseNote: "Updated dependencies, Windows network counters and SLF4J 2.x migration."
quickstart: |
  ProcessorInfo cpu = HardwareInfo.getProcessorInfo();

  System.out.println("Model: " + cpu.getModelName());
  System.out.println("Physical cores: " + cpu.getPhysicalCores());
  System.out.println("Logical cores: " + cpu.getLogicalCores());
  System.out.println("Temperature: " + cpu.getTemperature());

  for (String warning : cpu.getWarnings()) {
      System.out.println("Warning: " + warning);
  }
features:
  - "CPU, memory, BIOS, motherboard and operating system"
  - "Network interfaces, displays and graphics cards"
  - "Battery and storage details"
  - "Typed Java objects instead of formatted text"
  - "Nullable fields with warnings for missing data"
  - "Aggregate snapshot across ten components"
requirements:
  - label: "Java"
    value: "8 or later"
  - label: "Platforms"
    value: "Windows, Linux"
  - label: "macOS"
    value: "Not supported in 1.x"
  - label: "Build"
    value: "Maven or Gradle"
---

## What it does

jHardware exposes typed models for the CPU, memory, BIOS, motherboard, operating system, network interfaces, displays, graphics cards, battery and storage devices. Calls return Java objects, not formatted text.

Fields that the platform cannot provide are `null` or an empty collection, and each component's `getWarnings()` explains what was missing. If you need several components at once, `HardwareInfo.getSnapshot()` returns all ten in a single object.
