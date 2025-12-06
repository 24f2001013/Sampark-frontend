<template>
  <div class="scan-page">
    <div class="container">
      <h1>📱 NFC Scanner</h1>
      
      <!-- Scanner Component -->
      <div v-if="!scannedUser" class="scanner-section">
        <NFCScanner @scanned="handleScan" />
        
        <!-- Manual Input -->
        <div class="manual-input">
          <h3>Or enter registration number manually:</h3>
          <form @submit.prevent="handleManualScan">
            <input 
              v-model="manualRegNumber" 
              type="text" 
              placeholder="SAMP2024001"
              class="reg-input"
            />
            <button type="submit" class="scan-btn">Scan</button>
          </form>
        </div>
      </div>

      <!-- Scanned Profile -->
      <div v-else class="profile-section">
        <div class="profile-card">
          <button @click="resetScan" class="back-btn">← Scan Another</button>
          
          <div class="profile-header">
            <div class="avatar">
              {{ scannedUser.name[0].toUpperCase() }}
            </div>
            <h2>{{ scannedUser.name }}</h2>
            <p class="reg-num">{{ scannedUser.registration_number }}</p>
            <span v-if="scannedUser.is_dignitary" class="vip-badge">⭐ VIP</span>
          </div>

          <div class="profile-details">
            <div v-if="scannedUser.organization" class="detail-item">
              <strong>🏢 Organization:</strong>
              <p>{{ scannedUser.organization }}</p>
            </div>
            
            <div v-if="scannedUser.bio" class="detail-item">
              <strong>📝 Bio:</strong>
              <p>{{ scannedUser.bio }}</p>
            </div>

            <div v-if="scannedUser.interests" class="detail-item">
              <strong>💡 Interests:</strong>
              <p>{{ scannedUser.interests }}</p>
            </div>

            <div v-if="scannedUser.themes && scannedUser.themes.length > 0" class="detail-item">
              <strong>🎯 Themes:</strong>
              <div class="themes">
                <span v-for="theme in scannedUser.themes" :key="theme" class="theme-tag">
                  {{ theme }}
                </span>
              </div>
            </div>

            <div class="social-links">
              <a v-if="scannedUser.linkedin" :href="scannedUser.linkedin" target="_blank" class="social-btn">
                LinkedIn
              </a>
              <a v-if="scannedUser.twitter" :href="`https://twitter.com/${scannedUser.twitter.replace('@', '')}`" target="_blank" class="social-btn">
                Twitter
              </a>
            </div>
          </div>

          <div class="action-section">
            <button 
              v-if="!isConnected" 
              @click="connectWithUser" 
              class="connect-btn"
              :disabled="connecting"
            >
              {{ connecting ? 'Connecting...' : '🤝 Connect' }}
            </button>
            <div v-else class="connected-badge">
              ✓ Already Connected
            </div>
          </div>

          <div v-if="error" class="error-message">{{ error }}</div>
          <div v-if="success" class="success-message">{{ success }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import { useStore } from 'vuex';
import api from '../api';
import NFCScanner from '../components/NFCScanner.vue';

export default {
  name: 'ScanPage',
  components: {
    NFCScanner,
  },
  setup() {
    const route = useRoute();
    const store = useStore();
    
    const scannedUser = ref(null);
    const manualRegNumber = ref('');
    const connecting = ref(false);
    const error = ref('');
    const success = ref('');

    const currentUser = computed(() => store.getters.currentUser);
    const connections = computed(() => store.state.connections);
    
    const isConnected = computed(() => {
      if (!scannedUser.value) return false;
      return connections.value.some(
        conn => conn.connected_user_id === scannedUser.value.id
      );
    });

    // Check if registration number is in URL
    if (route.params.registrationNumber) {
      fetchProfile(route.params.registrationNumber);
    }

    async function fetchProfile(regNumber) {
      error.value = '';
      try {
        const data = await api.connection.scanProfile(regNumber);
        scannedUser.value = data;
      } catch (err) {
        error.value = err.message || 'User not found';
      }
    }

    const handleScan = (registrationNumber) => {
      fetchProfile(registrationNumber);
    };

    const handleManualScan = () => {
      if (manualRegNumber.value.trim()) {
        fetchProfile(manualRegNumber.value.trim());
        manualRegNumber.value = '';
      }
    };

    const resetScan = () => {
      scannedUser.value = null;
      error.value = '';
      success.value = '';
    };

    const connectWithUser = async () => {
      if (!scannedUser.value) return;
      
      connecting.value = true;
      error.value = '';
      success.value = '';

      try {
        await store.dispatch('createConnection', scannedUser.value.registration_number);
        success.value = `Successfully connected with ${scannedUser.value.name}!`;
      } catch (err) {
        error.value = err.message || 'Failed to create connection';
      } finally {
        connecting.value = false;
      }
    };

    return {
      scannedUser,
      manualRegNumber,
      connecting,
      error,
      success,
      isConnected,
      handleScan,
      handleManualScan,
      resetScan,
      connectWithUser,
    };
  },
};
</script>

<style scoped>
.scan-page {
  min-height: calc(100vh - 70px);
  padding: 40px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.container {
  max-width: 600px;
  margin: 0 auto;
}

.scan-page h1 {
  color: white;
  text-align: center;
  margin-bottom: 40px;
  font-size: 2.5rem;
}

.scanner-section {
  background: white;
  padding: 40px;
  border-radius: 20px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
}

.manual-input {
  margin-top: 30px;
  padding-top: 30px;
  border-top: 2px solid #f0f0f0;
}

.manual-input h3 {
  color: #333;
  margin-bottom: 20px;
  text-align: center;
}

.manual-input form {
  display: flex;
  gap: 10px;
}

.reg-input {
  flex: 1;
  padding: 15px;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 16px;
}

.reg-input:focus {
  outline: none;
  border-color: #667eea;
}

.scan-btn {
  padding: 15px 30px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s;
}

.scan-btn:hover {
  transform: translateY(-2px);
}

.profile-section {
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  overflow: hidden;
}

.profile-card {
  padding: 40px;
}

.back-btn {
  background: #f0f0f0;
  border: none;
  padding: 10px 20px;
  border-radius: 20px;
  cursor: pointer;
  margin-bottom: 20px;
  font-weight: 600;
  color: #666;
}

.back-btn:hover {
  background: #e0e0e0;
}

.profile-header {
  text-align: center;
  margin-bottom: 30px;
}

.avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  font-weight: bold;
  margin: 0 auto 20px;
}

.profile-header h2 {
  color: #333;
  margin-bottom: 10px;
}

.reg-num {
  color: #666;
  font-family: monospace;
}

.vip-badge {
  display: inline-block;
  margin-top: 10px;
  padding: 5px 15px;
  background: gold;
  border-radius: 20px;
  font-weight: 600;
  font-size: 0.9rem;
}

.profile-details {
  margin-bottom: 30px;
}

.detail-item {
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #f0f0f0;
}

.detail-item strong {
  display: block;
  color: #667eea;
  margin-bottom: 8px;
}

.detail-item p {
  color: #666;
  margin: 0;
  line-height: 1.6;
}

.themes {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
}

.theme-tag {
  padding: 5px 15px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 20px;
  font-size: 0.85rem;
}

.social-links {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.social-btn {
  flex: 1;
  padding: 10px;
  background: #0077b5;
  color: white;
  text-align: center;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
}

.action-section {
  text-align: center;
}

.connect-btn {
  width: 100%;
  padding: 15px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s;
}

.connect-btn:hover:not(:disabled) {
  transform: translateY(-2px);
}

.connect-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.connected-badge {
  padding: 15px;
  background: #efe;
  color: #383;
  border-radius: 10px;
  font-weight: 600;
  font-size: 18px;
}

.error-message {
  margin-top: 20px;
  background: #fee;
  color: #c33;
  padding: 12px;
  border-radius: 8px;
  text-align: center;
}

.success-message {
  margin-top: 20px;
  background: #efe;
  color: #383;
  padding: 12px;
  border-radius: 8px;
  text-align: center;
}
</style>