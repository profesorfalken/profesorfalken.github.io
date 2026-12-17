---
name: "WMI4Java"
tagline: "Query Windows Management Instrumentation classes from Java."
description: "WMI4Java is an Apache-2.0 Java library to query WMI classes, namespaces and object properties on Windows. Java 8+, PowerShell or VBScript engine, available on Maven Central."
order: 5
accent: "violet"
icon: "windows"
platforms:
  - "Windows"
java: "8+"
license: "Apache-2.0"
groupId: "com.profesorfalken"
artifactId: "WMI4Java"
repo: "https://github.com/profesorfalken/WMI4Java"
docs: "https://javadoc.io/doc/com.profesorfalken/WMI4Java"
maven: "https://central.sonatype.com/artifact/com.profesorfalken/WMI4Java"
issues: "https://github.com/profesorfalken/WMI4Java/issues"
releases: "https://github.com/profesorfalken/WMI4Java/releases"
standalone: false
jarNote: "The plain JAR needs jPowerShell. Maven or Gradle resolves it."
releaseNote: "Unicode VBScript output, long PowerShell values and Windows regression fixes."
quickstart: |
  Map<String, String> bios = WMI4Java.get().getWMIObject("Win32_BIOS");
  System.out.println(bios);

  List<String> classes = WMI4Java.get()
          .namespace("root/WMI")
          .listClasses();
features:
  - "Query any WMI class and read its properties"
  - "Choose the namespace, including root/WMI"
  - "Return one object or a list of objects"
  - "PowerShell engine by default, VBScript through cscript"
  - "Raw output and property filters"
  - "Windows, Java 8+"
requirements:
  - label: "Java"
    value: "8 or later"
  - label: "Platform"
    value: "Windows"
  - label: "Runtime"
    value: "PowerShell or cscript.exe"
  - label: "Dependency"
    value: "jPowerShell (resolved by Maven)"
---

## What it does

WMI4Java is a Java API to perform WMI queries on Windows. It can list the classes in a namespace, return the properties of a WMI object, or return a list of objects for classes such as processes or printers.

The default engine uses PowerShell; the VBScript engine runs `cscript.exe`. The 1.7.x line reads VBScript output as UTF-16LE so non-ASCII values survive regardless of the Windows code page. Use `getWMIObject` for single-object classes and `getWMIObjectList` for classes that can return several instances.

Remote access uses WMI over DCOM; WinRM/WSMan is out of scope.
