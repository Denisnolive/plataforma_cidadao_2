// Configuração base da API
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? '/api'  // Em produção, usar URL relativa
  : 'http://localhost:5000/api'  // Em desenvolvimento, usar URL completa

// Função auxiliar para fazer requisições
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  }

  try {
    const response = await fetch(url, config)
    const data = await response.json()
    
    if (!response.ok) {
      throw new Error(data.error || `HTTP error! status: ${response.status}`)
    }
    
    return data
  } catch (error) {
    console.error('API request failed:', error)
    throw error
  }
}

// Serviços para Problemas
export const problemsAPI = {
  // Listar problemas
  getProblems: (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    return apiRequest(`/problems?${queryString}`)
  },

  // Obter problema específico
  getProblem: (id) => {
    return apiRequest(`/problems/${id}`)
  },

  // Criar novo problema
  createProblem: (problemData) => {
    return apiRequest('/problems', {
      method: 'POST',
      body: JSON.stringify(problemData),
    })
  },

  // Votar em problema
  voteProblem: (id, userId) => {
    return apiRequest(`/problems/${id}/vote`, {
      method: 'POST',
      body: JSON.stringify({ user_id: userId }),
    })
  },

  // Obter comentários do problema
  getProblemComments: (id) => {
    return apiRequest(`/problems/${id}/comments`)
  },

  // Adicionar comentário
  addProblemComment: (id, commentData) => {
    return apiRequest(`/problems/${id}/comments`, {
      method: 'POST',
      body: JSON.stringify(commentData),
    })
  },

  // Obter estatísticas
  getProblemsStats: (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    return apiRequest(`/problems/stats?${queryString}`)
  },
}

// Serviços para Políticos
export const politiciansAPI = {
  // Listar políticos
  getPoliticians: (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    return apiRequest(`/politicians?${queryString}`)
  },

  // Obter político específico
  getPolitician: (id) => {
    return apiRequest(`/politicians/${id}`)
  },

  // Seguir/deixar de seguir político
  followPolitician: (id, userId) => {
    return apiRequest(`/politicians/${id}/follow`, {
      method: 'POST',
      body: JSON.stringify({ user_id: userId }),
    })
  },
}

// Serviços para Projetos
export const projectsAPI = {
  // Listar projetos
  getProjects: (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    return apiRequest(`/projects?${queryString}`)
  },

  // Obter projeto específico
  getProject: (id) => {
    return apiRequest(`/projects/${id}`)
  },

  // Criar novo projeto
  createProject: (projectData) => {
    return apiRequest('/projects', {
      method: 'POST',
      body: JSON.stringify(projectData),
    })
  },

  // Seguir/deixar de seguir projeto
  followProject: (id, userId) => {
    return apiRequest(`/projects/${id}/follow`, {
      method: 'POST',
      body: JSON.stringify({ user_id: userId }),
    })
  },

  // Adicionar entrada na timeline
  addProjectTimeline: (id, timelineData) => {
    return apiRequest(`/projects/${id}/timeline`, {
      method: 'POST',
      body: JSON.stringify(timelineData),
    })
  },
}

// Serviços para Enquetes
export const pollsAPI = {
  // Listar enquetes
  getPolls: (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    return apiRequest(`/polls?${queryString}`)
  },

  // Obter enquete específica
  getPoll: (id) => {
    return apiRequest(`/polls/${id}`)
  },

  // Criar nova enquete
  createPoll: (pollData) => {
    return apiRequest('/polls', {
      method: 'POST',
      body: JSON.stringify(pollData),
    })
  },

  // Votar em enquete
  votePoll: (id, voteData) => {
    return apiRequest(`/polls/${id}/vote`, {
      method: 'POST',
      body: JSON.stringify(voteData),
    })
  },

  // Obter resultados da enquete
  getPollResults: (id) => {
    return apiRequest(`/polls/${id}/results`)
  },

  // Encerrar enquete
  closePoll: (id) => {
    return apiRequest(`/polls/${id}/close`, {
      method: 'POST',
    })
  },

  // Obter estatísticas
  getPollsStats: (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    return apiRequest(`/polls/stats?${queryString}`)
  },
}

// Serviços para Usuários

// Listar usuários
export const usersAPI = {
  getUsers: () => {
    return apiRequest('/users')
  },

  // Criar usuário (rota antiga)
  createUser: (userData) => {
    return apiRequest('/users', {
      method: 'POST',
      body: JSON.stringify(userData),
    })
  },

  // Cadastro via JWT
  registerUser: (userData) => {
    return apiRequest('/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    })
  },

  // Obter usuário específico
  getUser: (id) => {
    return apiRequest(`/users/${id}`)
  },
}

// Função para simular usuário logado (para demonstração)
export const getCurrentUser = () => {
  // Em uma aplicação real, isso viria de um sistema de autenticação
  return {
    id: 1,
    username: 'maria_silva',
    email: 'maria@email.com'
  }
}

export default {
  problems: problemsAPI,
  politicians: politiciansAPI,
  projects: projectsAPI,
  polls: pollsAPI,
  users: usersAPI,
  getCurrentUser,
}

