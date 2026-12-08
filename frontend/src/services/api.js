const BASE_URL = import.meta.env.VITE_API_URL;

async function request(endpoint, { method = 'GET', body, token } = {}) {
  const headers = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  let data = {};
  try {
    data = await response.json();
  } catch {
    data = {};
  }

  if (!response.ok) {
    const error = new Error(data.message || `Request failed with status ${response.status}`);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

export function registerCustomer(payload) {
  return request('/auth/register', {
    method: 'POST',
    body: payload,
  });
}

export function loginUser(payload) {
  return request('/auth/login', {
    method: 'POST',
    body: payload,
  });
}

export function getHubs(token) {
  return request('/hubs', {
    method: 'GET',
    token,
  });
}

export function getMyParcels(token) {
  return request('/parcels/my', {
    method: 'GET',
    token,
  });
}

export function bookParcel(payload, token) {
  return request('/parcels', {
    method: 'POST',
    body: payload,
    token,
  });
}

export function cancelParcel(parcelId, token) {
  return request(`/parcels/${parcelId}/cancel`, {
    method: 'PATCH',
    token,
  });
}

export default request;
