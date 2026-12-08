import { readFile, writeFile } from "node:fs/promises";

const statsPath = new URL("../src/data/stats.json", import.meta.url);

const projects = [
  { id: "jsensors", repo: "jSensors", groupId: "com.profesorfalken", artifactId: "jSensors" },
  { id: "jprocesses", repo: "jProcesses", groupId: "org.jprocesses", artifactId: "jProcesses" },
  { id: "jhardware", repo: "jHardware", groupId: "org.jhardware", artifactId: "jHardware" },
];

const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "profesorfalken-site",
};

if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

async function getText(url) {
  const response = await fetch(url, { headers });
  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText} (${url})`);
  }
  return response.text();
}

async function getJson(url) {
  const response = await fetch(url, { headers });
  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText} (${url})`);
  }
  return response.json();
}

async function getMavenVersion(groupId, artifactId) {
  const groupPath = groupId.replaceAll(".", "/");
  const xml = await getText(
    `https://repo1.maven.org/maven2/${groupPath}/${artifactId}/maven-metadata.xml`,
  );
  const match =
    xml.match(/<release>([^<]+)<\/release>/) ??
    xml.match(/<latest>([^<]+)<\/latest>/);
  return match?.[1]?.trim() ?? null;
}

async function main() {
  const current = JSON.parse(await readFile(statsPath, "utf8"));
  const next = {
    ...current,
    checkedAt: new Date().toISOString().slice(0, 10),
    projects: { ...current.projects },
  };

  for (const project of projects) {
    const previous = current.projects?.[project.id] ?? {};
    let version = previous.version;
    let stars = previous.stars;
    let releaseDate = previous.releaseDate;

    const [maven, repo, release] = await Promise.allSettled([
      getMavenVersion(project.groupId, project.artifactId),
      getJson(`https://api.github.com/repos/profesorfalken/${project.repo}`),
      getJson(
        `https://api.github.com/repos/profesorfalken/${project.repo}/releases/latest`,
      ),
    ]);

    const releaseVersion =
      release.status === "fulfilled"
        ? String(release.value?.tag_name ?? "").replace(/^v/, "") || null
        : null;

    if (maven.status === "fulfilled" && maven.value) {
      version = maven.value;
      if (releaseVersion && releaseVersion !== maven.value) {
        console.warn(
          `[sync] ${project.id}: Maven reports ${maven.value} but GitHub released ${releaseVersion}; using Maven`,
        );
      }
    } else {
      if (releaseVersion) version = releaseVersion;
      if (maven.status === "rejected") {
        console.warn(`[sync] ${project.id}: Maven unavailable (${maven.reason.message})`);
      }
    }

    if (repo.status === "fulfilled") {
      stars = repo.value.stargazers_count;
    } else {
      console.warn(`[sync] ${project.id}: GitHub repo unavailable (${repo.reason.message})`);
    }

    if (release.status === "fulfilled" && release.value?.published_at) {
      releaseDate = release.value.published_at.slice(0, 10);
      if (!version) {
        version = String(release.value.tag_name ?? "").replace(/^v/, "");
      }
    } else if (release.status === "rejected") {
      console.warn(`[sync] ${project.id}: GitHub release unavailable (${release.reason.message})`);
    }

    if (!version) {
      console.warn(`[sync] ${project.id}: no version found, keeping previous value`);
    }

    next.projects[project.id] = { version, stars, releaseDate };
    console.log(
      `[sync] ${project.id}: v${version} · ${stars} stars · ${releaseDate}`,
    );
  }

  await writeFile(statsPath, `${JSON.stringify(next, null, 2)}\n`);
  console.log(`[sync] wrote ${statsPath.pathname}`);
}

main().catch((error) => {
  console.error(`[sync] ${error.message}`);
  console.error("[sync] keeping the committed stats; the build will continue");
});
