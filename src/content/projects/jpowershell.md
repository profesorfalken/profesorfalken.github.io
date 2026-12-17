---
name: "jPowerShell"
tagline: "Run PowerShell commands from Java and reuse a persistent session."
description: "jPowerShell is an Apache-2.0 Java library that runs PowerShell commands from Java, with reusable sessions, output and error capture. Java 8+, Windows, available on Maven Central."
order: 4
accent: "sky"
icon: "terminal"
platforms:
  - "Windows"
java: "8+"
license: "Apache-2.0"
groupId: "com.profesorfalken"
artifactId: "jPowerShell"
repo: "https://github.com/profesorfalken/jPowerShell"
docs: "https://javadoc.io/doc/com.profesorfalken/jPowerShell"
maven: "https://central.sonatype.com/artifact/com.profesorfalken/jPowerShell"
issues: "https://github.com/profesorfalken/jPowerShell/issues"
releases: "https://github.com/profesorfalken/jPowerShell/releases"
standalone: false
jarNote: "jPowerShell has no runtime dependencies."
releaseNote: "Fixes for command output, Windows line endings and PowerShell session cleanup."
quickstart: |
  try (PowerShell powerShell = PowerShell.openSession()) {
      PowerShellResponse response = powerShell.executeCommand("Get-Process");
      System.out.println(response.getCommandOutput());
  } catch (PowerShellNotAvailableException ex) {
      System.out.println("PowerShell is not available");
  }
features:
  - "Run a single PowerShell command in one call"
  - "Keep one session open for several commands"
  - "Fluent chaining with executeCommandAndChain"
  - "Read command output and error status"
  - "Configure timeouts and session options"
  - "Handle missing PowerShell explicitly"
requirements:
  - label: "Java"
    value: "8 or later"
  - label: "Platform"
    value: "Windows"
  - label: "Runtime"
    value: "PowerShell available"
  - label: "Build"
    value: "Maven or Gradle"
---

## What it does

jPowerShell wraps the PowerShell console in a small Java API. You can execute a one-off command or keep a session open across calls. Each session starts a PowerShell process in the background, so reusing it is more efficient when you need several commands.

Responses expose the command output and whether the last command failed. If PowerShell is not installed, `PowerShellNotAvailableException` makes the failure explicit. Timeouts and other options can be set through `jpowershell.properties` or passed per call.

jPowerShell is also the default engine behind [WMI4Java](https://github.com/profesorfalken/WMI4Java).
