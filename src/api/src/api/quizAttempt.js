// QuizAttempt API helpers
const BASE_URL = 'https://app.base44.com/api/apps/697dd6e46fb1d597e81cc852/entities/QuizAttempt';

function getApiKey() {
  try {
    return import.meta.env.VITE_BASE44_API_KEY || window?.localStorage?.getItem('api_key') || '';
  } catch (e) {
    return '';
  }
}

export async function fetchQuizAttemptEntities(apiKey) {
  const key = apiKey || getApiKey();
  const res = await fetch(BASE_URL, {
    headers: { api_key: key, 'Content-Type': 'application/json' }
  });
  if (!res.ok) throw new Error(`Fetch QuizAttempt failed: ${res.status} ${res.statusText}`);
  return res.json();
}

export async function updateQuizAttemptEntity(entityId, updateData, apiKey) {
  const key = apiKey || getApiKey();
  const res = await fetch(`${BASE_URL}/${entityId}`, {
    method: 'PUT',
    headers: { api_key: key, 'Content-Type': 'application/json' },
    body: JSON.stringify(updateData)
  });
  if (!res.ok) throw new Error(`Update QuizAttempt failed: ${res.status} ${res.statusText}`);
  return res.json();
}

export default { fetchQuizAttemptEntities, updateQuizAttemptEntity };
