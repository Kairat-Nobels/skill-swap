const BASE_URL = 'https://a5f914f6ab06fab7.mokky.dev'

export const getToken = () => localStorage.getItem('token')

export const getCurrentUser = () => {
    const user = localStorage.getItem('currentUser')
    return user ? JSON.parse(user) : null
}

export const setAuthData = ({ token, user }) => {
    localStorage.setItem('token', token)
    localStorage.setItem('currentUser', JSON.stringify(user))
    localStorage.setItem('authRole', user.role || 'user')
}

export const clearAuthData = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('currentUser')
    localStorage.removeItem('authRole')
}

export const apiFetch = async (endpoint, options = {}, withAuth = true) => {
    const token = getToken()

    const headers = {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
    }

    if (withAuth && token) {
        headers.Authorization = `Bearer ${token}`
    }

    const response = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        headers,
    })

    let data = null

    try {
        data = await response.json()
    } catch {
        data = null
    }

    if (!response.ok) {
        throw new Error(
            data?.message || data?.error || `Ошибка ${response.status}`
        )
    }

    return data
}

export const authApi = {
    register: async (payload) => {
        return apiFetch(
            '/register',
            {
                method: 'POST',
                body: JSON.stringify(payload),
            },
            false
        )
    },

    login: async (payload) => {
        return apiFetch(
            '/auth',
            {
                method: 'POST',
                body: JSON.stringify(payload),
            },
            false
        )
    },

    me: async () => {
        return apiFetch('/auth_me')
    },
}

export const usersApi = {
    getAll: async () => apiFetch('/users'),

    getById: async (id) => apiFetch(`/users/${id}`),

    update: async (id, payload) =>
        apiFetch(`/users/${id}`, {
            method: 'PATCH',
            body: JSON.stringify(payload),
        }),

    remove: async (id) =>
        apiFetch(`/users/${id}`, {
            method: 'DELETE',
        }),
}

export const categoriesApi = {
    getAll: async () => apiFetch('/categories'),

    create: async (payload) =>
        apiFetch('/categories', {
            method: 'POST',
            body: JSON.stringify(payload),
        }),

    remove: async (id) =>
        apiFetch(`/categories/${id}`, {
            method: 'DELETE',
        }),
}

export const reviewsApi = {
    getAll: async () => apiFetch('/reviews'),

    create: async (payload) =>
        apiFetch('/reviews', {
            method: 'POST',
            body: JSON.stringify(payload),
        }),

    remove: async (id) =>
        apiFetch(`/reviews/${id}`, {
            method: 'DELETE',
        }),
}

export const portfoliosApi = {
    getAll: async () => apiFetch('/portfolios'),

    create: async (payload) =>
        apiFetch('/portfolios', {
            method: 'POST',
            body: JSON.stringify(payload),
        }),

    remove: async (id) =>
        apiFetch(`/portfolios/${id}`, {
            method: 'DELETE',
        }),
}

export const recalculateUserRating = async (userId) => {
    const [allReviews, user] = await Promise.all([
        reviewsApi.getAll(),
        usersApi.getById(userId),
    ])

    const userReviews = Array.isArray(allReviews)
        ? allReviews.filter(
              (review) => String(review.userId) === String(userId)
          )
        : []

    const averageRating = userReviews.length
        ? Number(
              (
                  userReviews.reduce(
                      (sum, review) => sum + Number(review.rating || 0),
                      0
                  ) / userReviews.length
              ).toFixed(1)
          )
        : 0

    const updatedUser = await usersApi.update(userId, {
        ...user,
        rating: averageRating,
    })

    return updatedUser
}

export const requestsApi = {
    getAll: async () => apiFetch('/requests'),

    getById: async (id) =>
        apiFetch(`/requests/${id}`),

    create: async (payload) =>
        apiFetch('/requests', {
            method: 'POST',
            body: JSON.stringify(payload),
        }),

    update: async (id, payload) =>
        apiFetch(`/requests/${id}`, {
            method: 'PATCH',
            body: JSON.stringify(payload),
        }),

    remove: async (id) =>
        apiFetch(`/requests/${id}`, {
            method: 'DELETE',
        }),
}