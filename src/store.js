import { createStore } from 'vuex';
import api from './api';

export default createStore({
  state: {
    user: null,
    token: localStorage.getItem('token') || null,
    connections: [],
    stats: null,
    loading: false,
    error: null,
  },

  mutations: {
    SET_USER(state, user) {
      state.user = user;
    },
    SET_TOKEN(state, token) {
      state.token = token;
      if (token) {
        localStorage.setItem('token', token);
      } else {
        localStorage.removeItem('token');
      }
    },
    SET_CONNECTIONS(state, connections) {
      state.connections = connections;
    },
    SET_STATS(state, stats) {
      state.stats = stats;
    },
    SET_LOADING(state, loading) {
      state.loading = loading;
    },
    SET_ERROR(state, error) {
      state.error = error;
    },
    CLEAR_AUTH(state) {
      state.user = null;
      state.token = null;
      state.connections = [];
      state.stats = null;
      localStorage.removeItem('token');
    },
  },

  actions: {
    async login({ commit }, { registrationNumber, password }) {
      commit('SET_LOADING', true);
      commit('SET_ERROR', null);
      try {
        const data = await api.auth.login(registrationNumber, password);
        commit('SET_TOKEN', data.token);
        commit('SET_USER', data.user);
        return data;
      } catch (error) {
        commit('SET_ERROR', error.message);
        throw error;
      } finally {
        commit('SET_LOADING', false);
      }
    },

    async fetchProfile({ commit }) {
      commit('SET_LOADING', true);
      try {
        const user = await api.profile.getProfile();
        commit('SET_USER', user);
        return user;
      } catch (error) {
        commit('SET_ERROR', error.message);
        throw error;
      } finally {
        commit('SET_LOADING', false);
      }
    },

    async updateProfile({ commit }, profileData) {
      commit('SET_LOADING', true);
      try {
        const user = await api.profile.updateProfile(profileData);
        commit('SET_USER', user);
        return user;
      } catch (error) {
        commit('SET_ERROR', error.message);
        throw error;
      } finally {
        commit('SET_LOADING', false);
      }
    },

    async fetchConnections({ commit }) {
      try {
        const connections = await api.connection.getConnections();
        commit('SET_CONNECTIONS', connections);
        return connections;
      } catch (error) {
        commit('SET_ERROR', error.message);
        throw error;
      }
    },

    async createConnection({ dispatch, commit }, registrationNumber) {
      try {
        await api.connection.createConnection(registrationNumber);
        await dispatch('fetchConnections');
      } catch (error) {
        commit('SET_ERROR', error.message);
        throw error;
      }
    },

    async fetchStats({ commit }) {
      try {
        const stats = await api.analytics.getStats();
        commit('SET_STATS', stats);
        return stats;
      } catch (error) {
        commit('SET_ERROR', error.message);
        throw error;
      }
    },

    logout({ commit }) {
      commit('CLEAR_AUTH');
    },
  },

  getters: {
    isAuthenticated: (state) => !!state.token,
    isAdmin: (state) => state.user?.is_admin || false,
    currentUser: (state) => state.user,
    connectionCount: (state) => state.connections.length,
  },
});