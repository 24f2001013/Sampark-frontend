<template>
  <div class="nfc-scanner">
    <div v-if="!supported" class="not-supported">
      <h3>⚠️ NFC Not Supported</h3>
      <p>Your device doesn't support Web NFC. Please use the manual input below or scan QR codes instead.</p>
    </div>

    <div v-else class="scanner-active">
      <div class="scanner-animation">
        <div class="pulse"></div>
        <div class="nfc-icon">📱</div>
      </div>
      
      <h3>{{ scanning ? 'Hold your phone near the NFC tag' : 'Ready to scan' }}</h3>
      <p class="status">{{ status }}</p>
      
      <button v-if="!scanning" @click="startScanning" class="start-btn">
        Start NFC Scanning
      </button>
      <button v-else @click="stopScanning" class="stop-btn">
        Stop Scanning
      </button>
    </div>

    <!-- QR Code Scanner (Alternative) -->
    <div class="qr-section">
      <h3>📷 Or Scan QR Code</h3>
      <button @click="openQRScanner" class="qr-btn">
        Open QR Scanner
      </button>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, onUnmounted } from 'vue';

export default {
  name: 'NFCScanner',
  emits: ['scanned'],
  setup(props, { emit }) {
    const supported = ref(false);
    const scanning = ref(false);
    const status = ref('Waiting to scan...');
    const reader = ref(null);

    onMounted(() => {
      // Check if Web NFC is supported (Chrome Android only)
      if ('NDEFReader' in window) {
        supported.value = true;
      }
    });

    const startScanning = async () => {
      try {
        reader.value = new window.NDEFReader();
        await reader.value.scan();
        
        scanning.value = true;
        status.value = 'Scanning... Hold your phone near an NFC tag';

        reader.value.addEventListener('reading', ({ message, serialNumber }) => {
          status.value = 'Tag detected! Reading...';
          
          // Extract registration number from NFC tag
          for (const record of message.records) {
            const textDecoder = new TextDecoder(record.encoding);
            const registrationNumber = textDecoder.decode(record.data);
            
            status.value = `Scanned: ${registrationNumber}`;
            emit('scanned', registrationNumber);
            
            // Auto-stop after successful scan
            setTimeout(() => {
              stopScanning();
            }, 1000);
            
            break;
          }
        });

        reader.value.addEventListener('readingerror', () => {
          status.value = 'Error reading NFC tag. Please try again.';
        });

      } catch (error) {
        console.error('NFC Scan failed:', error);
        status.value = `Error: ${error.message}`;
        scanning.value = false;
      }
    };

    const stopScanning = () => {
      scanning.value = false;
      status.value = 'Scanning stopped';
    };

    const openQRScanner = () => {
      // For QR code scanning, you would integrate a library like:
      // - html5-qrcode
      // - qr-scanner
      // Or use device camera with navigator.mediaDevices.getUserMedia
      
      alert('QR Scanner feature - Integrate a QR code library like html5-qrcode or use device camera');
      
      // Example: If you want to use device camera
      // You can install html5-qrcode: npm install html5-qrcode
      // Then import and use it here
    };

    onUnmounted(() => {
      if (scanning.value) {
        stopScanning();
      }
    });

    return {
      supported,
      scanning,
      status,
      startScanning,
      stopScanning,
      openQRScanner,
    };
  },
};
</script>

<style scoped>
.nfc-scanner {
  text-align: center;
}

.not-supported {
  padding: 30px;
  background: #fff3cd;
  border-radius: 10px;
  margin-bottom: 20px;
}

.not-supported h3 {
  color: #856404;
  margin-bottom: 10px;
}

.not-supported p {
  color: #856404;
  margin: 0;
}

.scanner-active {
  padding: 30px;
}

.scanner-animation {
  position: relative;
  width: 150px;
  height: 150px;
  margin: 0 auto 30px;
}

.pulse {
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: rgba(102, 126, 234, 0.2);
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.3);
    opacity: 0;
  }
}

.nfc-icon {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 4rem;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% {
    transform: translate(-50%, -50%) translateY(0);
  }
  50% {
    transform: translate(-50%, -50%) translateY(-10px);
  }
}

.scanner-active h3 {
  color: #333;
  margin-bottom: 10px;
}

.status {
  color: #666;
  margin-bottom: 20px;
  font-style: italic;
}

.start-btn,
.stop-btn,
.qr-btn {
  padding: 15px 40px;
  border: none;
  border-radius: 25px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s;
}

.start-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.stop-btn {
  background: #dc3545;
  color: white;
}

.start-btn:hover,
.stop-btn:hover,
.qr-btn:hover {
  transform: translateY(-2px);
}

.qr-section {
  margin-top: 40px;
  padding-top: 40px;
  border-top: 2px solid #f0f0f0;
}

.qr-section h3 {
  color: #333;
  margin-bottom: 20px;
}

.qr-btn {
  background: #28a745;
  color: white;
}
</style>