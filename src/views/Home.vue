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
          <button @click="showAboutSampark = true" class="btn btn-info">About Sampark</button>
          <button @click="showAboutPDEU = true" class="btn btn-info">About PDEU</button>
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
    <!-- About Sampark Modal -->
<div v-if="showAboutSampark" class="modal-overlay" @click="showAboutSampark = false">
  <div class="modal-content" @click.stop>
    <button class="close-btn" @click="showAboutSampark = false">✕</button>
    <h2>About Sampark</h2>
    <p>
      Sampark is an innovative event networking platform designed to help participants 
      connect meaningfully during events. Using NFC technology and smart QR codes, 
      attendees can instantly exchange contact information, discover shared interests, 
      and build valuable connections.
    </p>
    <h3>Features:</h3>
    <ul>
      <li>🤝 Instant connection via NFC/QR scanning</li>
      <li>👤 Personalized profiles with interests and themes</li>
      <li>📊 Networking analytics and connection tracking</li>
      <li>🎯 Theme-based participant discovery</li>
      <li>💼 Professional networking made easy</li>
    </ul>
  </div>
</div>

<!-- About PDEU Modal -->
<div v-if="showAboutPDEU" class="modal-overlay" @click="showAboutPDEU = false">
  <div class="modal-content" @click.stop>
    <button class="close-btn" @click="showAboutPDEU = false">✕</button>
    <h2>About PDEU</h2>
    <p>
      Pandit Deendayal Energy University (PDEU) is a leading private university 
      in Gujarat, India, specializing in energy, engineering, and technology education. 
      Established in 2007, PDEU is known for its state-of-the-art facilities and 
      industry-focused curriculum.
    </p>
    <h3>Key Highlights:</h3>
    <ul>
      <li>🎓 Premier energy and technology university</li>
      <li>🏢 Strong industry partnerships and placements</li>
      <li>🔬 Advanced research facilities</li>
      <li>🌍 Global collaborations and exchange programs</li>
      <li>💡 Innovation and entrepreneurship focus</li>
    </ul>
    <p>
      <strong>Website:</strong> <a href="https://www.pdpu.ac.in" target="_blank">www.pdpu.ac.in</a>
    </p>
  </div>
</div>
  </div>
</template>

<script>
import { ref } from 'vue';
import GoogleFormEmbed from '../components/GoogleFormEmbed.vue';

export default {
  name: 'Home',
  components: {
    GoogleFormEmbed,
  },
  setup() {
    const showAboutSampark = ref(false);
    const showAboutPDEU = ref(false);

    return {
      showAboutSampark,
      showAboutPDEU,
    };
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

.btn-info {
  background: #17a2b8;
  color: white;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.modal-content {
  background: white;
  border-radius: 20px;
  padding: 40px;
  max-width: 600px;
  width: 100%;
  max-height: 80vh;
  overflow-y: auto;
  position: relative;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.close-btn {
  position: absolute;
  top: 15px;
  right: 15px;
  background: none;
  border: none;
  font-size: 2rem;
  cursor: pointer;
  color: #666;
  line-height: 1;
  padding: 5px 10px;
}

.close-btn:hover {
  color: #333;
}

.modal-content h2 {
  color: #667eea;
  margin-bottom: 20px;
}

.modal-content h3 {
  color: #333;
  margin-top: 20px;
  margin-bottom: 10px;
}

.modal-content p {
  color: #666;
  line-height: 1.8;
  margin-bottom: 15px;
}

.modal-content ul {
  list-style: none;
  padding: 0;
}

.modal-content ul li {
  padding: 8px 0;
  color: #666;
}

.modal-content a {
  color: #667eea;
  text-decoration: none;
  font-weight: 600;
}

.modal-content a:hover {
  text-decoration: underline;
}
</style>
</style>