---
name: "jProcesses"
tagline: "List, inspect and control operating-system processes with a typed, cross-platform API."
description: "jProcesses is an Apache-2.0 Java library to list, inspect and control operating-system processes on Windows, Linux and macOS. Java 8+, available on Maven Central."
order: 2
accent: "amber"
icon: "list"
platforms:
  - "Windows"
  - "Linux"
  - "macOS"
java: "8+"
license: "Apache-2.0"
groupId: "org.jprocesses"
artifactId: "jProcesses"
repo: "https://github.com/profesorfalken/jProcesses"
docs: "https://javadoc.io/doc/org.jprocesses/jProcesses"
maven: "https://central.sonatype.com/artifact/org.jprocesses/jProcesses"
issues: "https://github.com/profesorfalken/jProcesses/issues"
releases: "https://github.com/profesorfalken/jProcesses/releases"
standalone: false
jarNote: "The plain JAR needs WMI4Java on Windows. Maven or Gradle resolves it."
releaseNote: "WMI4Java 1.7.0, safer output parsing and serializable process information."
quickstart: |
  List<ProcessInfo> processes = JProcesses.getProcessList();

  for (ProcessInfo process : processes) {
      System.out.println(process.getPid() + " " + process.getName());
      System.out.println("  CPU: " + process.getCpuUsage());
      System.out.println("  Memory: " + process.getPhysicalMemory());
  }
features:
  - "List every process with PID, name, user and command"
  - "Read CPU and physical/virtual memory usage"
  - "Kill a process by PID"
  - "Change priority on Windows, Linux and macOS"
  - "Filter by PID or process name"
  - "Fast mode that skips extra WMI calls on Windows"
requirements:
  - label: "Java"
    value: "8 or later"
  - label: "Platforms"
    value: "Windows, Linux, macOS"
  - label: "Windows"
    value: "WMI4Java (resolved by Maven)"
  - label: "Build"
    value: "Maven or Gradle"
---

## What it does

jProcesses exposes a small API over the operating system's process list. On Unix it reads `ps`; on Windows it uses WMI through WMI4Java. Either way, you get typed `ProcessInfo` objects instead of parsing text.

You can list all processes, filter them by PID or name, read CPU and memory usage, kill them and change their priority. PIDs must be positive, and `ProcessInfo` is serializable, so it can cross process or network boundaries.
