const BASE_URL = '/api/checks';

const request = async (url, options = {}) => {
  const response = await fetch(url, options);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || data.error || 'Something went wrong');
  }

  return data;
};

export const analyzeChanges = (payload) => {
  return request(BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
};

export const getReports = () => {
  return request(BASE_URL);
};

export const getReportById = (id) => {
  return request(`${BASE_URL}/${id}`);
};

export const getAIInsights = (id) => {
  return request(`${BASE_URL}/${id}/insights`, {
    method: 'POST',
  });
};