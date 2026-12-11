async function req(method, url, body) {
  const res = await fetch(url, {
    method,
    credentials: 'include',
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || 'Something went wrong');
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}
// Sends a file's raw bytes. The job description travels in a header so the body stays the file itself.
export async function uploadResume(file, { role = '', jd = '' } = {}) {
  const res = await fetch(`/api/resume/analyze?role=${encodeURIComponent(role)}`, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/octet-stream', ...(jd ? { 'X-Jd': encodeURIComponent(jd.slice(0, 6000)) } : {}) }, body: file });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || 'Could not check that file.'), { status: res.status });
  return data;
}
export const api = {
  get: (u) => req('GET', u),
  post: (u, b) => req('POST', u, b || {}),
  put: (u, b) => req('PUT', u, b || {}),
};
