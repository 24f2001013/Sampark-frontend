<template>
  <div class="form-container">
    <!-- Option 1: Embed Google Form via iframe -->
    <div v-if="useGoogleForm" class="google-form-embed">
      <iframe 
        :src="googleFormUrl"
        width="100%" 
        height="800" 
        frameborder="0" 
        marginheight="0" 
        marginwidth="0">
        Loading…
      </iframe>
    </div>

    <!-- Option 2: Custom Form that submits to our backend -->
    <div v-else class="custom-form">
      <form @submit.prevent="handleSubmit">
        <div class="form-group">
          <label for="name">Full Name *</label>
          <input 
            id="name" 
            v-model="formData.name" 
            type="text" 
            required 
            placeholder="Enter your full name"
          />
        </div>

        <div class="form-group">
          <label for="email">Email *</label>
          <input 
            id="email" 
            v-model="formData.email" 
            type="email" 
            required 
            placeholder="your.email@example.com"
          />
        </div>

        <div class="form-group">
          <label for="phone">Phone Number</label>
          <input 
            id="phone" 
            v-model="formData.phone" 
            type="tel" 
            placeholder="+91 1234567890"
          />
        </div>

        <div class="form-group">
          <label for="organization">Organization/Company</label>
          <input 
            id="organization" 
            v-model="formData.organization" 
            type="text" 
            placeholder="Your organization name"
          />
        </div>

        <div v-if="error" class="error-message">
          {{ error }}
        </div>

        <div v-if="success" class="success-message">
          {{ success }}
        </div>

        <button type="submit" class="submit-btn" :disabled="loading">
          {{ loading ? 'Submitting...' : 'Register' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue';
import api from '../api';

export default {
  name: 'GoogleFormEmbed',
  setup() {
    // Toggle between Google Form embed or custom form
    const useGoogleForm = ref(false); // Set to true to use Google Form
    const googleFormUrl = ref('https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform?embedded=true');
    
    const formData = ref({
      name: '',
      email: '',
      phone: '',
      organization: '',
    });

    const loading = ref(false);
    const error = ref('');
    const success = ref('');

    const handleSubmit = async () => {
      loading.value = true;
      error.value = '';
      success.value = '';

      try {
        const response = await api.auth.register(formData.value);
        success.value = `Registration successful! Your registration number is ${response.registration_number}. Please check your email for further instructions.`;
        
        // Reset form
        formData.value = {
          name: '',
          email: '',
          phone: '',
          organization: '',
        };
      } catch (err) {
        error.value = err.message || 'Registration failed. Please try again.';
      } finally {
        loading.value = false;
      }
    };

    return {
      useGoogleForm,
      googleFormUrl,
      formData,
      loading,
      error,
      success,
      handleSubmit,
    };
  },
};
</script>

<style scoped>
.form-container {
  max-width: 700px;
  margin: 0 auto;
}

.google-form-embed {
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
}

.custom-form {
  background: white;
  padding: 40px;
  border-radius: 15px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
}

.form-group {
  margin-bottom: 25px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: #333;
  font-weight: 600;
}

.form-group input {
  width: 100%;
  padding: 12px 15px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.3s;
}

.form-group input:focus {
  outline: none;
  border-color: #667eea;
}

.error-message {
  background: #fee;
  color: #c33;
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 20px;
}

.success-message {
  background: #efe;
  color: #383;
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 20px;
}

.submit-btn {
  width: 100%;
  padding: 15px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s;
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-2px);
}

.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>