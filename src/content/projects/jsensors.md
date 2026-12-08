---
name: "jSensors"
tagline: "Monitor temperatures, fans and every other sensor the machine exposes."
description: "jSensors is an Apache-2.0 Java library that reads temperatures, fan speeds and other hardware sensors on Windows and Linux. Java 8+, available on Maven Central."
order: 1
accent: "mint"
icon: "thermometer"
platforms:
  - "Windows"
  - "Linux"
java: "8+"
license: "Apache-2.0"
groupId: "com.profesorfalken"
artifactId: "jSensors"
repo: "https://github.com/profesorfalken/jSensors"
docs: "https://javadoc.io/doc/com.profesorfalken/jSensors"
maven: "https://central.sonatype.com/artifact/com.profesorfalken/jSensors"
issues: "https://github.com/profesorfalken/jSensors/issues"
releases: "https://github.com/profesorfalken/jSensors/releases"
standalone: true
releaseNote: "A component-oriented model for CPUs, GPUs, disks and every other chip that reports a sensor."
quickstart: |
  Components components = JSensors.get.components();

  for (Cpu cpu : components.cpus) {
      System.out.println("Found CPU: " + cpu.name);

      for (Temperature temp : cpu.sensors.temperatures) {
          System.out.println(temp.name + ": " + temp.value + " C");
      }

      for (Fan fan : cpu.sensors.fans) {
          System.out.println(fan.name + ": " + fan.value + " RPM");
      }
  }
features:
  - "CPU package and per-core temperatures"
  - "Fan speeds in RPM"
  - "GPU temperatures"
  - "Disk and NVMe temperatures"
  - "Battery, Wi-Fi and USB-C sensors under components.others"
  - "Motherboard sensor chips"
requirements:
  - label: "Java"
    value: "8 or later"
  - label: "Platforms"
    value: "Windows, Linux"
  - label: "Windows"
    value: "PowerShell available"
  - label: "Privileges"
    value: "Administrator for some sensors"
---

## What it does

jSensors scans the hardware sensors exposed by the operating system and normalises them into Java objects. Components are named after the chip they come from — `coretemp`, `nvme`, `acpitz`, `it8728` — so you always know what you are reading.

Chips that do not map to a supported component type, such as batteries, Wi-Fi cards or USB-C power supplies, are returned under `components.others`. No sensor is silently lost.
