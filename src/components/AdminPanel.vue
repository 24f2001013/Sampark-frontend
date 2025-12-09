<template>
  <div class="admin-panel">
    <h2>🔐 Admin Panel</h2>

    <div class="tabs">
      <button 
        :class="{ active: activeTab === 'pending' }" 
        @click="activeTab = 'pending'"
      >
        Pending Approvals ({{ pendingUsers.length }})
      </button>
      <button 
        :class="{ active: activeTab === 'all' }" 
        @click="activeTab = 'all'"
      >
        All Users
      </button>
    </div>

    <!-- Pending Registrations -->
    <div v-if="activeTab === 'pending'" class="tab-content">
      <div v-if="loading" class="loading">Loading...</div>
      
      <div v-else-if="pendingUsers.length === 0" class="empty-state">
        <p>✓ No pending registrations</p>
      </div>

      <div v-else class="users-list">
        <div 
          v-for="user in pendingUsers" 
          :key="user.id" 
          class="user-card"
        >
          <div class="user-info">
            <h3>{{ user.name }}</h3>
            <p><strong>Email:</strong> {{ user.email }}</p>
            <p v-if="user.phone"><strong>Phone:</strong> {{ user.phone }}</p>
            <p v-if="user.organization"><strong>Organization:</strong> {{ user.organization }}</p>
            <p><strong>Registration #:</strong> {{ user.registration_number }}</p>
            <p class="date">Registered: {{ formatDate(user.created_at) }}</p>
          </div>

          <div class="actions">
            <button 
              @click="approveUser(user.id)" 
              class="approve-btn"
              :disabled="approving === user.id"
            >
              {{ approving === user.id ? 'Approving...' : '✓ Approve' }}
            </button>
            <button 
              @click="rejectUser(user.id)" 
              class="reject-btn"
            >
              ✗ Reject
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- All Users -->
    <div v-if="activeTab === 'all'" class="tab-content">
      <div v-if="loading" class="loading">Loading...</div>

      <div v-else class="users-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Reg Number</th>
              <th>Status</th>
              <th>Connections</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in allUsers" :key="user.id">
              <td>{{ user.name }}</td>
              <td>{{ user.email }}</td>
              <td><code>{{ user.registration_number }}</code></td>
              <td>
                <span :class="`status-badge ${user.status}`">
                  {{ user.status }}
                </span>
              </td>
              <td>{{ getConnectionCount(user.id) }}</td>
              <td>
                <button 
                  v-if="!user.is_dignitary"
                  @click="makeVIP(user.id)" 
                  class="vip-btn"
                >
                  ⭐ Make VIP
                </button>
                <span v-else class="vip-badge">VIP</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div v-if="message" :class="`message ${messageType}`">
      {{ message }}
    </div>
  </div>
</template>

<script>
import { ref, onMounted, computed } from 'vue';
import api from '../api';

export default {
  name: 'AdminPanel',
  setup() {
    const activeTab = ref('pending');
    const pendingUsers = ref([]);
    const allUsers = ref([]);
    const loading = ref(false);
    const approving = ref(null);
    const message = ref('');
    const messageType = ref('success');

    const fetchPendingUsers = async () => {
      loading.value = true;
      try {
        const data = await api.admin.getPendingRegistrations();
        pendingUsers.value = data;
      } catch (error) {
        showMessage('Failed to fetch pending users', 'error');
      } finally {
        loading.value = false;
      }
    };

    const fetchAllUsers = async () => {
      loading.value = true;
      try {
        const data = await api.admin.getAllUsers();
        allUsers.value = data;
      } catch (error) {
        showMessage('Failed to fetch users', 'error');
      } finally {
        loading.value = false;
      }
    };

    const approveUser = async (userId) => {
      approving.value = userId;
      try {
        await api.admin.approveRegistration(userId);
        showMessage('User approved! Credentials sent via email.', 'success');
        await fetchPendingUsers();
      } catch (error) {
        showMessage(error.message || 'Failed to approve user', 'error');
      } finally {
        approving.value = null;
      }
    };

    const rejectUser = async (userId) => {
  if (!confirm('Are you sure you want to reject this registration?')) return;
  
  approving.value = userId; // Reuse loading state
  try {
    await api.admin.rejectRegistration(userId);
    showMessage('User registration rejected', 'success');
    await fetchPendingUsers();
  } catch (error) {
    showMessage(error.message || 'Failed to reject user', 'error');
  } finally {
    approving.value = null;
  }
};

    const makeVIP = async (userId) => {
      // You would need to add a makeVIP endpoint in backend
      showMessage('Make VIP functionality - Add endpoint in backend', 'error');
    };

    const getConnectionCount = (userId) => {
      // This would need to be fetched from backend
      return '—';
    };

    const formatDate = (dateString) => {
      if (!dateString) return '—';
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    };

    const showMessage = (msg, type = 'success') => {
      message.value = msg;
      messageType.value = type;
      setTimeout(() => {
        message.value = '';
      }, 5000);
    };

    onMounted(() => {
      fetchPendingUsers();
      fetchAllUsers();
    });

    return {
      activeTab,
      pendingUsers,
      allUsers,
      loading,
      approving,
      message,
      messageType,
      approveUser,
      rejectUser,
      makeVIP,
      getConnectionCount,
      formatDate,
    };
  },
};
</script>

<style scoped>
.admin-panel {
  padding: 20px;
}

h2 {
  color: #333;
  margin-bottom: 30px;
}

.tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 30px;
  border-bottom: 2px solid #e0e0e0;
}

.tabs button {
  padding: 12px 24px;
  background: none;
  border: none;
  border-bottom: 3px solid transparent;
  cursor: pointer;
  font-weight: 600;
  color: #666;
  transition: all 0.3s;
}

.tabs button.active {
  color: #667eea;
  border-bottom-color: #667eea;
}

.tab-content {
  min-height: 300px;
}

.loading {
  text-align: center;
  padding: 40px;
  color: #666;
}

.empty-state {
  text-align: center;
  padding: 60px;
  color: #999;
  font-size: 1.1rem;
}

.users-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.user-card {
  background: white;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}

.user-info h3 {
  color: #333;
  margin-bottom: 10px;
}

.user-info p {
  margin: 5px 0;
  color: #666;
}

.user-info .date {
  color: #999;
  font-size: 0.9rem;
  margin-top: 10px;
}

.actions {
  display: flex;
  gap: 10px;
}

.approve-btn,
.reject-btn,
.vip-btn {
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s;
}

.approve-btn {
  background: #28a745;
  color: white;
}

.reject-btn {
  background: #dc3545;
  color: white;
}

.vip-btn {
  background: gold;
  color: #333;
}

.approve-btn:hover,
.reject-btn:hover,
.vip-btn:hover {
  transform: translateY(-2px);
}

.approve-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.users-table {
  background: white;
  border-radius: 10px;
  overflow: hidden;
}

table {
  width: 100%;
  border-collapse: collapse;
}

thead {
  background: #f8f9fa;
}

th {
  padding: 15px;
  text-align: left;
  font-weight: 600;
  color: #333;
}

td {
  padding: 15px;
  border-top: 1px solid #e0e0e0;
}

code {
  background: #f0f0f0;
  padding: 2px 8px;
  border-radius: 4px;
  font-family: monospace;
}

.status-badge {
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 0.85rem;
  font-weight: 600;
}

.status-badge.pending {
  background: #fff3cd;
  color: #856404;
}

.status-badge.approved {
  background: #d4edda;
  color: #155724;
}

.status-badge.rejected {
  background: #f8d7da;
  color: #721c24;
}

.vip-badge {
  padding: 4px 12px;
  background: gold;
  border-radius: 12px;
  font-weight: 600;
  font-size: 0.85rem;
}

.message {
  position: fixed;
  bottom: 20px;
  right: 20px;
  padding: 15px 25px;
  border-radius: 8px;
  font-weight: 600;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  z-index: 1000;
}

.message.success {
  background: #d4edda;
  color: #155724;
}

.message.error {
  background: #f8d7da;
  color: #721c24;
}
</style>