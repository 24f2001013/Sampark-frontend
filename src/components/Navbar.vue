<template>
  <nav class="navbar">
    <div class="nav-container">
      <div class="logo">
        <router-link to="/dashboard">🎯 Sampark</router-link>
      </div>
      
      <ul class="nav-links">
        <li><router-link to="/dashboard">Dashboard</router-link></li>
        <li><router-link to="/scan">Scan NFC</router-link></li>
        <li v-if="isAdmin"><router-link to="/admin">Admin</router-link></li>
        <li class="user-info">
          <span>{{ user?.name }}</span>
          <button @click="handleLogout" class="logout-btn">Logout</button>
        </li>
      </ul>
    </div>
  </nav>
</template>

<script>
import { computed } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';

export default {
  name: 'Navbar',
  setup() {
    const store = useStore();
    const router = useRouter();
    
    const user = computed(() => store.getters.currentUser);
    const isAdmin = computed(() => store.getters.isAdmin);

    const handleLogout = () => {
      store.dispatch('logout');
      router.push('/login');
    };

    return {
      user,
      isAdmin,
      handleLogout,
    };
  },
};
</script>

<style scoped>
.navbar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 70px;
}

.logo a {
  font-size: 1.5rem;
  font-weight: bold;
  color: white;
  text-decoration: none;
}

.nav-links {
  display: flex;
  list-style: none;
  align-items: center;
  gap: 30px;
}

.nav-links li a {
  color: white;
  text-decoration: none;
  font-weight: 500;
  transition: opacity 0.3s;
}

.nav-links li a:hover {
  opacity: 0.8;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 15px;
}

.user-info span {
  color: white;
  font-weight: 500;
}

.logout-btn {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: none;
  padding: 8px 20px;
  border-radius: 20px;
  cursor: pointer;
  font-weight: 500;
  transition: background 0.3s;
}

.logout-btn:hover {
  background: rgba(255, 255, 255, 0.3);
}
</style>