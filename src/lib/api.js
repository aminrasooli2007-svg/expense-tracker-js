
const API_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000/api";

const request = async (endpoint, options = {}) => {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const data =
    response.status === 204 ? null : await response.json();

  if (!response.ok) {
    throw new Error(data?.message || "Something went wrong");
  }

  return data;
};

export const api = {
  auth: {
    register: (userData) =>
      request("/auth/register", {
        method: "POST",
        body: JSON.stringify(userData),
      }),

    login: (credentials) =>
      request("/auth/login", {
        method: "POST",
        body: JSON.stringify(credentials),
      }),

    logout: () =>
      request("/auth/logout", {
        method: "POST",
      }),

    me: () => request("/auth/me"),
  },

  transactions: {
    getAll: () => request("/transactions"),

    create: (transaction) =>
      request("/transactions", {
        method: "POST",
        body: JSON.stringify(transaction),
      }),

    update: (id, transaction) =>
      request(`/transactions/${id}`, {
        method: "PATCH",
        body: JSON.stringify(transaction),
      }),

    delete: (id) =>
      request(`/transactions/${id}`, {
        method: "DELETE",
      }),
  },

  budgets: {
    getAll: (month) =>
      request(`/budgets?month=${encodeURIComponent(month)}`),

    create: (budget) =>
      request("/budgets", {
        method: "POST",
        body: JSON.stringify(budget),
      }),

    update: (id, budget) =>
      request(`/budgets/${id}`, {
        method: "PATCH",
        body: JSON.stringify(budget),
      }),

    delete: (id) =>
      request(`/budgets/${id}`, {
        method: "DELETE",
      }),
  },

  debts: {
    getAll: () => request("/debts"),

    create: (debt) =>
      request("/debts", {
        method: "POST",
        body: JSON.stringify(debt),
      }),

    update: (id, debt) =>
      request(`/debts/${id}`, {
        method: "PATCH",
        body: JSON.stringify(debt),
      }),

    delete: (id) =>
      request(`/debts/${id}`, {
        method: "DELETE",
      }),

    addPayment: (id, payment) =>
      request(`/debts/${id}/payments`, {
        method: "POST",
        body: JSON.stringify(payment),
      }),
  },

  reports: {
    get: (period = "year") =>
      request(`/reports?period=${encodeURIComponent(period)}`),
  },
};
