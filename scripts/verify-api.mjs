const baseUrl = process.env.PORTFOLIO_API_URL || 'http://localhost:5000';

async function verify(path) {
  const response = await fetch(`${baseUrl}${path}`);
  const body = await response.json();
  console.log(`${path}: HTTP ${response.status}`, JSON.stringify(body));
  if (!response.ok) process.exitCode = 1;
  return body;
}

await verify('/api/health');
const projects = await verify('/api/github/projects');
if (!Array.isArray(projects.projects) || projects.projects.length === 0) {
  throw new Error('GitHub projects endpoint returned no repositories');
}
