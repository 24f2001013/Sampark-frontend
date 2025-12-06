<template>
  <div class="user-profile">
    <div v-if="!editing" class="profile-view">
      <div class="profile-field">
        <label>Name:</label>
        <p>{{ user?.name }}</p>
      </div>
      <div class="profile-field">
        <label>Email:</label>
        <p>{{ user?.email }}</p>
      </div>
      <div class="profile-field">
        <label>Organization:</label>
        <p>{{ user?.organization || 'Not specified' }}</p>
      </div>
      <div class="profile-field">
        <label>Bio:</label>
        <p>{{ user?.bio || 'No bio added yet' }}</p>
      </div>
      <div class="profile-field">
        <label>Interests:</label>
        <p>{{ user?.interests || 'No interests added yet' }}</p>
      </div>
      <div class="profile-field">
        <label>Themes:</label>
        <div class="themes">
          <span v-for="theme in user?.themes" :key="theme" class="theme-tag">
            {{ theme }}
          </span>
          <span v-if="!user?.themes || user.themes.length === 0" class="empty">
            No themes selected
          </span>
        </div>
      </div>
      <div class="profile-field">
        <label>LinkedIn:</label>
        <p>{{ user?.linkedin || 'Not provided' }}</p>
      </div>
      <div class="profile-field">
        <label>Twitter:</label>
        <p>{{ user?.twitter || 'Not provided' }}</p>
      </div>
      
      <button @click="startEditing" class="edit-btn">Edit Profile</button>
    </div>

    <div v-else class="profile-edit">
      <div class="form-group">
        <label>Bio</label>
        <textarea 
          v-model="formData.bio" 
          rows="3" 
          placeholder="Tell us about yourself..."
        ></textarea>
      </div>

      <div class="form-group">
        <label>Interests</label>
        <textarea 
          v-model="formData.interests" 
          rows="2" 
          placeholder="AI, Web Development, Entrepreneurship..."
        ></textarea>
      </div>

      <div class="form-group">
        <label>Themes (comma separated)</label>
        <input 
          v-model="themesString" 
          type="text" 
          placeholder="Technology, Business, Design"
        />
      </div>

      <div class="form-group">
        <label>LinkedIn Profile</label>
        <input 
          v-model="formData.linkedin" 
          type="url" 
          placeholder="https://linkedin.com/in/yourprofile"
        />
      </div>

      <div class="form-group">
        <label>Twitter Handle</label>
        <input 
          v-model="formData.twitter" 
          type="text" 
          placeholder="@yourhandle"
        />
      </div>

      <div v-if="error" class="error-message">{{ error }}</div>
      <div v-if="success" class="success-message">{{ success }}</div>

      <div class="button-group">
        <button @click="saveProfile" class="save-btn" :disabled="loading">
          {{ loading ? 'Saving...' : 'Save Changes' }}
        </button>
        <button @click="cancelEditing" class="cancel-btn">Cancel</button>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue';
import { useStore } from 'vuex';

export default {
  name: 'UserProfile',
  setup() {
    const store = useStore();
    const editing = ref(false);
    const loading = ref(false);
    const error = ref('');
    const success = ref('');

    const user = computed(() => store.getters.currentUser);

    const formData = ref({
      bio: '',
      interests: '',
      linkedin: '',
      twitter: '',
    });

    const themesString = ref('');

    const startEditing = () => {
      formData.value = {
        bio: user.value?.bio || '',
        interests: user.value?.interests || '',
        linkedin: user.value?.linkedin || '',
        twitter: user.value?.twitter || '',
      };
      themesString.value = user.value?.themes?.join(', ') || '';
      editing.value = true;
      error.value = '';
      success.value = '';
    };

    const cancelEditing = () => {
      editing.value = false;
      error.value = '';
      success.value = '';
    };

    const saveProfile = async () => {
      loading.value = true;
      error.value = '';
      success.value = '';

      try {
        const themes = themesString.value
          .split(',')
          .map(t => t.trim())
          .filter(t => t.length > 0);

        await store.dispatch('updateProfile', {
          ...formData.value,
          themes,
        });

        success.value = 'Profile updated successfully!';
        setTimeout(() => {
          editing.value = false;
          success.value = '';
        }, 2000);
      } catch (err) {
        error.value = err.message || 'Failed to update profile';
      } finally {
        loading.value = false;
      }
    };

    return {
      user,
      editing,
      loading,
      error,
      success,
      formData,
      themesString,
      startEditing,
      cancelEditing,
      saveProfile,
    };
  },
};
</script>

<style scoped>
.user-profile {
  width: 100%;
}

.profile-view {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.profile-field {
  border-bottom: 1px solid #f0f0f0;
  padding-bottom: 10px;
}

.profile-field label {
  display: block;
  font-weight: 600;
  color: #666;
  margin-bottom: 5px;
  font-size: 0.9rem;
}

.profile-field p {
  color: #333;
  margin: 0;
}

.themes {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.theme-tag {
  display: inline-block;
  padding: 5px 15px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 20px;
  font-size: 0.85rem;
}

.empty {
  color: #999;
  font-style: italic;
}

.edit-btn {
  margin-top: 20px;
  width: 100%;
  padding: 12px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s;
}

.edit-btn:hover {
  transform: translateY(-2px);
}

.profile-edit {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: #333;
  font-weight: 600;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  font-family: inherit;
  transition: border-color 0.3s;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #667eea;
}

.error-message {
  background: #fee;
  color: #c33;
  padding: 10px;
  border-radius: 8px;
  font-size: 14px;
}

.success-message {
  background: #efe;
  color: #383;
  padding: 10px;
  border-radius: 8px;
  font-size: 14px;
}

.button-group {
  display: flex;
  gap: 10px;
}

.save-btn,
.cancel-btn {
  flex: 1;
  padding: 12px;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s;
}

.save-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.save-btn:hover:not(:disabled) {
  transform: translateY(-2px);
}

.save-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.cancel-btn {background: #f0f0f0;
color: #666;
}
.cancel-btn:hover {
background: #e0e0e0;
}
</style>