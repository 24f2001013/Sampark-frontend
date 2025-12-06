<template>
  <div class="dashboard">
    <div class="container">
      <div class="welcome-section">
        <h1>Welcome back, {{ user?.name }}! 👋</h1>
        <p class="reg-number">Registration: <strong>{{ user?.registration_number }}</strong></p>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon">🤝</div>
          <div class="stat-content">
            <h3>{{ connectionCount }}</h3>
            <p>Total Connections</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">🎯</div>
          <div class="stat-content">
            <h3>{{ user?.themes?.length || 0 }}</h3>
            <p>Interest Themes</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">⭐</div>
          <div class="stat-content">
            <h3>{{ user?.is_dignitary ? 'VIP' : 'Member' }}</h3>
            <p>Status</p>
          </div>
        </div>
      </div>

      <div class="dashboard-grid">
        <!-- Profile Section -->
        <div class="dashboard-card">
          <h2>👤 Your Profile</h2>
          <UserProfile />
        </div>

        <!-- Connections Section -->
        <div class="dashboard-card">
          <h2>🤝 Recent Connections</h2>
          <div v-if="loading" class="loading">Loading connections...</div>
          <div v-else-if="connections.length === 0" class="empty-state">
            <p>No connections yet. Start scanning NFC tags to connect!</p>
            <router-link to="/scan" class="btn-primary">Scan Now</router-link>
          </div>
          <div v-else class="connections-list">
            <div 
              v-for="conn in connections.slice(0, 5)" 
              :key="conn.id" 
              class="connection-item"
            >
              <div class="connection-avatar">
                {{ conn.user.name[0].toUpperCase() }}
              </div>
              <div class="connection-info">
                <h4>{{ conn.user.name }}</h4>
                <p>{{ conn.user.organization }}</p>
                <small>Connected: {{ formatDate(conn.connected_at) }}</small>
              </div>
            </div>
            <router-link to="/scan" class="view-all">View All Connections →</router-link>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="quick-actions">
        <h2>Quick Actions</h2>
        <div class="action-grid">
          <router-link to="/scan" class="action-card">
            <div class="action-icon">📱</div>
            <h3>Scan NFC</h3>
            <p>Connect with participants</p>
          </router-link>
          <button @click="shareProfile" class="action-card">
            <div class="action-icon">🔗</div>
            <h3>Share Profile</h3>
            <p>Share your QR code</p>
          </button>
          <router-link to="/dashboard" class="action-card">
            <div class="action-icon">📊</div>
            <h3>View Analytics</h3>
            <p>See your networking stats</p>
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue';
import { useStore } from 'vuex';
import UserProfile from '../components/UserProfile.vue';

export default {
  name: 'Dashboard',
  components: {
    UserProfile,
  },
  setup() {
    const store = useStore();
    const loading = ref(true);

    const user = computed(() => store.getters.currentUser);
    const connections = computed(() => store.state.connections);
    const connectionCount = computed(() => store.getters.connectionCount);

    const fetchData = async () => {
      loading.value = true;
      try {
        await store.dispatch('fetchProfile');
        await store.dispatch('fetchConnections');
        await store.dispatch('fetchStats');
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        loading.value = false;
      }
    };

    const formatDate = (dateString) => {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };

    const shareProfile = () => {
      const url = `${window.location.origin}/scan/${user.value.registration_number}`;
      if (navigator.share) {
        navigator.share({
          title: 'My Sampark Profile',
          text: `Connect with me at Sampark!`,
          url: url,
        });
      } else {
        navigator.clipboard.writeText(url);
        alert('Profile link copied to clipboard!');
      }
    };

    onMounted(() => {
      fetchData();
    });

    return {
      user,
      connections,
      connectionCount,
      loading,
      formatDate,
      shareProfile,
    };
  },
};
</script>

<style scoped>
.dashboard {
  padding: 40px 20px;
  min-height: calc(100vh - 70px);
  background: #f5f5f5;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.welcome-section {
  margin-bottom: 40px;
}

.welcome-section h1 {
  font-size: 2.5rem;
  color: #333;
  margin-bottom: 10px;
}

.reg-number {
  color: #666;
  font-size: 1.1rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
}

.stat-card {
  background: white;
  padding: 30px;
  border-radius: 15px;
  display: flex;
  align-items: center;
  gap: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.stat-icon {
  font-size: 3rem;
}

.stat-content h3 {
  font-size: 2rem;
  color: #667eea;
  margin: 0;
}

.stat-content p {
  color: #666;
  margin: 5px 0 0 0;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 30px;
  margin-bottom: 40px;
}

.dashboard-card {
  background: white;
  padding: 30px;
  border-radius: 15px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.dashboard-card h2 {
  margin-bottom: 20px;
  color: #333;
}

.loading {
  text-align: center;
  color: #666;
  padding: 20px;
}

.empty-state {
  text-align: center;
  padding: 40px 20px;
}

.empty-state p {
  color: #666;
  margin-bottom: 20px;
}

.btn-primary {
  display: inline-block;
  padding: 12px 30px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-decoration: none;
  border-radius: 25px;
  font-weight: 600;
  transition: transform 0.2s;
}

.btn-primary:hover {
  transform: translateY(-2px);
}

.connections-list {
  max-height: 400px;
  overflow-y: auto;
}

.connection-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  border-bottom: 1px solid #f0f0f0;
}

.connection-avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: bold;
}

.connection-info h4 {
  margin: 0 0 5px 0;
  color: #333;
}

.connection-info p {
  margin: 0 0 5px 0;
  color: #666;
  font-size: 0.9rem;
}

.connection-info small {
  color: #999;
  font-size: 0.85rem;
}

.view-all {
  display: block;
  text-align: center;
  padding: 15px;
  color: #667eea;
  text-decoration: none;
  font-weight: 600;
}

.quick-actions {
  margin-top: 40px;
}

.quick-actions h2 {
  margin-bottom: 20px;
  color: #333;
}

.action-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.action-card {
  background: white;
  padding: 30px;
  border-radius: 15px;
  text-align: center;
  cursor: pointer;
  border: 2px solid transparent;
  transition: all 0.3s;
  text-decoration: none;
  color: inherit;
}

.action-card:hover {
  border-color: #667eea;
  transform: translateY(-5px);
}
.action-icon {
font-size: 3rem;
margin-bottom: 15px;
}
.action-card h3 {
color: #333;
margin-bottom: 10px;
}
.action-card p {
color: #666;
margin: 0;
}
</style>