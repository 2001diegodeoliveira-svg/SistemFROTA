const apiKey = "napi_2yy99ojqowve0aoiupewul67n23pav662m31d8cy9g0nmqblhz944wut6ulhuuna";

async function main() {
  // Criar projeto
  const projRes = await fetch("https://console.neon.tech/api/v2/projects", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
    body: JSON.stringify({ project: { name: "sgi-protege-frotas" } }),
  });
  const proj = await projRes.json();
  console.log("PROJECT:", JSON.stringify(proj, null, 2));
  if (!projRes.ok) process.exit(1);

  const projectId = proj.project.id;
  const branchId = proj.project.default_branch_id;
  const db = proj.project.database_name || "neondb";
  const role = proj.project.default_role || "neondb_owner";

  // Obter connection string
  const connRes = await fetch(`https://console.neon.tech/api/v2/projects/${projectId}/connection_uri?branch_id=${branchId}&database_name=${db}&role_name=${role}`, {
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Accept": "application/json",
    },
  });
  const conn = await connRes.json();
  console.log("CONN:", JSON.stringify(conn, null, 2));
  if (connRes.ok) {
    console.log("DATABASE_URL=" + conn.uri);
  }
}

main().catch(e => { console.error(e); process.exit(1); });
