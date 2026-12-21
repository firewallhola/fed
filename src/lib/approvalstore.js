let state = {
  requests: [],
};

export function submitRequest(data) {
  const newRequest = {
    id: Date.now(),
    payload: data,
    approved: false,
    createdAt: new Date().toISOString(),
  };

  state.requests.unshift(newRequest);
}

export function approveRequest(id) {
  state.requests = state.requests.map((req) =>
    req.id === id
      ? { ...req, approved: true }
      : req
  );
}

export function denyRequest(id) {
  state.requests = state.requests.map((req) =>
    req.id === id
      ? {
          ...req,
          denied: true,
          deniedAt: new Date().toISOString(),
        }
      : req
  );
}

export function getState() {
  return state;
}