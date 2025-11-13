export async function saveAnalysisToBackend(params: {
  projectName: string;
  industry: string;
  description: string;
  language: string;
  files: File[];
  backendUrl?: string;
}): Promise<any> {
  const {
    projectName,
    industry,
    description,
    language,
    files,
    backendUrl,
  } = params;

  const base = backendUrl || (import.meta?.env?.VITE_BACKEND_URL as string) || 'https://startupapi.pythonanywhere.com';
  const url = `${base.replace(/\/$/, '')}/api/analyses/`;

  const form = new FormData();
  form.append('project_name', projectName);
  form.append('industry', industry);
  form.append('description', description);
  form.append('language', language);
  for (const f of files) {
    form.append('files', f, f.name);
  }

  const res = await fetch(url, {
    method: 'POST',
    body: form,
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Backend save failed (${res.status}). ${text}`);
  }

  return res.json();
}
