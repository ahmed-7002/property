const STORAGE_KEYS = {
  USERS: 'app_users',
  CURRENT_USER: 'app_current_user',
  PROPERTIES: 'app_properties',
  TASKS: 'app_tasks',
};

export const localStorage = {
  getUsers: () => {
    try {
      const data = window.localStorage.getItem(STORAGE_KEYS.USERS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  },

  setUsers: (users: any[]) => {
    window.localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  },

  getCurrentUser: () => {
    try {
      const data = window.localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      return null;
    }
  },

  setCurrentUser: (user: any) => {
    if (user) {
      window.localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
      window.localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  },

  getProperties: () => {
    try {
      const data = window.localStorage.getItem(STORAGE_KEYS.PROPERTIES);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  },

  setProperties: (properties: any[]) => {
    window.localStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(properties));
  },

  getTasks: () => {
    try {
      const data = window.localStorage.getItem(STORAGE_KEYS.TASKS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  },

  setTasks: (tasks: any[]) => {
    window.localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  },

  clear: () => {
    window.localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  },
};
