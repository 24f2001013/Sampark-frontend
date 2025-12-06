<template>
  <div class="home">
    <section class="hero">
      <div class="hero-content">
        <h1>🎯 Welcome to Sampark</h1>
        <p class="tagline">Connect, Network, Grow</p>
        <p class="description">
          Register for the event, get your unique NFC credentials, and start networking!
        </p>
        <div class="cta-buttons">
          <router-link to="/login" class="btn btn-primary">Login</router-link>
          <a href="#register" class="btn btn-secondary">Register Now</a>
        </div>
      </div>
    </section>

    <section id="register" class="register-section">
      <div class="container">
        <h2>Register for Event</h2>
        <p class="section-desc">Fill out the form below to register. You'll receive credentials via email after admin approval.</p>
        
        <GoogleFormEmbed />
      </div>
    </section>

    <section class="features">
      <div class="container">
        <h2>How It Works</h2>
        <div class="feature-grid">
          <div class="feature-card">
            <div class="icon">📝</div>
            <h3>1. Register</h3>
            <p>Fill out the registration form with your details</p>
          </div>
          <div class="feature-card">
            <div class="icon">✅</div>
            <h3>2. Get Approved</h3>
            <p>Admin reviews and approves your registration</p>
          </div>
          <div class="feature-card">
            <div class="icon">📧</div>
            <h3>3. Receive Credentials</h3>
            <p>Get your login credentials via email</p>
          </div>
          <div class="feature-card">
            <div class="icon">👤</div>
            <h3>4. Setup Profile</h3>
            <p>Login and customize your profile with interests</p>
          </div>
          <div class="feature-card">
            <div class="icon">📱</div>
            <h3>5. Scan & Connect</h3>
            <p>Use NFC or QR codes to connect with participants</p>
          </div>
          <div class="feature-card">
            <div class="icon">📊</div>
            <h3>6. Track Analytics</h3>
            <p>View your connections and networking stats</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import GoogleFormEmbed from '../components/GoogleFormEmbed.vue';

export default {
  name: 'Home',
  components: {
    GoogleFormEmbed,
  },
};
</script>

<style scoped>
.home {
  min-height: 100vh;
}

.hero {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 100px 20px;
  text-align: center;
}

.hero-content h1 {
  font-size: 3rem;
  margin-bottom: 20px;
}

.tagline {
  font-size: 1.5rem;
  margin-bottom: 20px;
  opacity: 0.9;
}

.description {
  font-size: 1.1rem;
  margin-bottom: 40px;
  opacity: 0.9;
}

.cta-buttons {
  display: flex;
  gap: 20px;
  justify-content: center;
}

.btn {
  padding: 15px 40px;
  border-radius: 30px;
  text-decoration: none;
  font-weight: 600;
  font-size: 1.1rem;
  transition: transform 0.3s;
}

.btn:hover {
  transform: translateY(-3px);
}

.btn-primary {
  background: white;
  color: #667eea;
}

.btn-secondary {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 2px solid white;
}

.register-section {
  padding: 80px 20px;
  background: white;
}

.features {
  padding: 80px 20px;
  background: #f9f9f9;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

h2 {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 20px;
  color: #333;
}

.section-desc {
  text-align: center;
  color: #666;
  margin-bottom: 40px;
  font-size: 1.1rem;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  margin-top: 50px;
}

.feature-card {
  background: white;
  padding: 30px;
  border-radius: 15px;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s;
}

.feature-card:hover {
  transform: translateY(-5px);
}

.icon {
  font-size: 3rem;
  margin-bottom: 15px;
}

.feature-card h3 {
  color: #667eea;
  margin-bottom: 10px;
}

.feature-card p {
  color: #666;
}
</style>