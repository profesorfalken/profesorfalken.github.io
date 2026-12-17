import { readFile, rename, writeFile } from "node:fs/promises";

if (process.env.SKIP_SYNC === "1") {
  console.log("[sync] skipped (SKIP_SYNC=1)");
  process.exit(0);
}

const statsPath = new URL("../src/data/stats.json", import.meta.url);
const tmpPath = new URL("../src/data/stats.json.tmp", import.meta.url);
const USER_AGENT = "profesorfalken-site";
const GITHUB_API = "https://api.github.com";

const projects = [
  { id: "jsensors", repo: "jSensors", groupId: "com.profesorfalken", artifactId: "jSensors" },
  { id: "jprocesses", repo: "jProcesses", groupId: "org.jprocesses", artifactId: "jProcesses" },
  { id: "jhardware", repo: "jHardware", groupId: "org.jhardware", artifactId: "jHardware" },
  { id: "jpowershell", repo: "jPowerShell", groupId: "com.profesorfalken", artifactId: "jPowerShell" },
  { id: "wmi4java", repo: "WMI4Java", groupId: "com.profesorfalken", artifactId: "WMI4Java" },
];

function githubHeaders() {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": USER_AGENT,
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

const mavenHeaders = {
  Accept: "application/xml",
  "User-Agent": USER_AGENT,
};

async function request(url, { headers, asJson = false } = {}) {
  let lastError;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers,
        signal: AbortSignal.timeout(10_000),
      });
      if (response.status === 429 || response.status >= 500) {
        const error = new Error(`${response.status} ${response.statusText} (${url})`);
        error.retryable = true;
        throw error;
      }
      if (!response.ok) {
        const error = new Error(`${response.status} ${response.statusText} (${url})`);
        error.retryable = false;
        throw error;
      }
      return asJson ? response.json() : response.text();
    } catch (error) {
      lastError = error;
      if (attempt < 2 && error.retryable !== false) {
        await new Promise((resolve) => setTimeout(resolve, 500 * (attempt + 1)));
      } else {
        break;
      }
    }
  }
  throw lastError;
}

async function getGitHubJson(path) {
  return request(`${GITHUB_API}${path}`, {
    headers: githubHeaders(),
    asJson: true,
  });
}

async function getMavenVersion(groupId, artifactId) {
  const groupPath = groupId.replaceAll(".", "/");
  const xml = await request(
    `https://repo1.maven.org/maven2/${groupPath}/${artifactId}/maven-metadata.xml`,
    { headers: mavenHeaders },
  );
  const match =
    xml.match(/<release>([^<]+)<\/release>/) ??
    xml.match(/<latest>([^<]+)<\/latest>/);
  return match?.[1]?.trim() ?? null;
}

function normalizeVersion(tag) {
  return String(tag ?? "").replace(/^v/, "") || null;
}

async function getReleaseForVersion(repo, version, latestRelease) {
  if (latestRelease && normalizeVersion(latestRelease.tag_name) === version) {
    return latestRelease;
  }
  for (const tag of [`v${version}`, version]) {
    try {
      return await getGitHubJson(
        `/repos/profesorfalken/${repo}/releases/tags/${encodeURIComponent(tag)}`,
      );
    } catch {
      // Try the next tag format.
    }
  }
  return null;
}

async function main() {
  const current = JSON.parse(await readFile(statsPath, "utf8"));
  const next = {
    ...current,
    projects: { ...current.projects },
  };
  let networkOk = false;

  for (const project of projects) {
    const previous = current.projects?.[project.id] ?? {};
    const [maven, repo, latestRelease] = await Promise.allSettled([
      getMavenVersion(project.groupId, project.artifactId),
      getGitHubJson(`/repos/profesorfalken/${project.repo}`),
      getGitHubJson(`/repos/profesorfalken/${project.repo}/releases/latest`),
    ]);

    const mavenVersion = maven.status === "fulfilled" ? maven.value : null;
    const latest =
      latestRelease.status === "fulfilled" ? latestRelease.value : null;
    const releaseVersion =
      mavenVersion ?? normalizeVersion(latest?.tag_name) ?? previous.version;

    if (!releaseVersion) {
      console.warn(
        `[sync] ${project.id}: no version found; keeping previous stats`,
      );
      continue;
    }

    let release = null;
    if (latest || mavenVersion) {
      release = await getReleaseForVersion(
        project.repo,
        releaseVersion,
        latest,
      ).catch(() => null);
    }

    if (maven.status === "fulfilled") networkOk = true;
    else console.warn(`[sync] ${project.id}: Maven unavailable (${maven.reason.message})`);

    if (repo.status === "fulfilled") networkOk = true;
    else console.warn(`[sync] ${project.id}: GitHub repo unavailable (${repo.reason.message})`);

    if (latestRelease.status === "fulfilled") networkOk = true;
    else console.warn(`[sync] ${project.id}: GitHub release unavailable (${latestRelease.reason.message})`);

    if (releaseVersion !== normalizeVersion(latest?.tag_name) && mavenVersion) {
      console.warn(
        `[sync] ${project.id}: Maven reports ${mavenVersion} but the latest GitHub release is ${normalizeVersion(latest?.tag_name) ?? "unknown"}; using Maven`,
      );
    }

    const stars =
      repo.status === "fulfilled" ? repo.value.stargazers_count : previous.stars;
    const releaseDate = release?.published_at?.slice(0, 10) ?? previous.releaseDate;

    next.projects[project.id] = { version: releaseVersion, stars, releaseDate };
    console.log(
      `[sync] ${project.id}: v${releaseVersion} · ${stars} stars · ${releaseDate}`,
    );
  }

  next.checkedAt = networkOk
    ? new Date().toISOString().slice(0, 10)
    : current.checkedAt;
  await writeFile(tmpPath, `${JSON.stringify(next, null, 2)}\n`);
  await rename(tmpPath, statsPath);
  console.log(`[sync] wrote ${statsPath.pathname}`);
}

main().catch((error) => {
  console.error(`[sync] ${error.message}`);
  console.error("[sync] keeping the committed stats; the build will continue");
});
