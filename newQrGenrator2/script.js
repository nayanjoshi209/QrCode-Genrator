// DOM Elements
const generateBtn = document.getElementById("generate-btn");
const qrImg = document.getElementById("qr-img");
const imgBox = document.getElementById("img-box");
const inputText = document.getElementById("qr-text");
const clearBtn = document.getElementById("clear-btn");
const downloadBtn = document.getElementById("download-btn");
const qrSizeSelect = document.getElementById("qr-size");
const quickLinks = document.querySelectorAll(".quick-link");
const notification = document.getElementById("notification");
const qrCanvas = document.getElementById("qr-canvas");

// Generate QR Code
generateBtn.addEventListener("click", generateQRCode);

// Clear input field
clearBtn.addEventListener("click", () => {
    inputText.value = "";
    inputText.focus();
    clearQRCode();
});

// Download QR code
downloadBtn.addEventListener("click", downloadQRCode);

// Quick links
quickLinks.forEach(link => {
    link.addEventListener("click", () => {
        const url = link.getAttribute("data-url");
        const text = link.getAttribute("data-text");
        
        if (url) {
            inputText.value = url;
        } else if (text) {
            inputText.value = text;
        }
        
        generateQRCode();
    });
});

// Generate QR code on Enter key press
inputText.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        generateQRCode();
    }
});

// Clear QR code when input is cleared
inputText.addEventListener("input", () => {
    if (inputText.value.length === 0) {
        clearQRCode();
    }
});

// Generate QR Code function
function generateQRCode() {
    const text = inputText.value.trim();
    const size = qrSizeSelect.value;
    
    if (text.length === 0) {
        showNotification("Please enter some text or a URL", "error");
        inputText.focus();
        return;
    }
    
    // Add loading effect to button
    generateBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Generating...</span>';
    generateBtn.disabled = true;
    
    // Construct the QR code URL
    const encodedText = encodeURIComponent(text);
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}&data=${encodedText}&bgcolor=F8F9FF&color=6a11cb&margin=15`;
    
    // Set the image source
    qrImg.src = qrUrl;
    
    // When image loads, show it
    qrImg.onload = () => {
        // Hide placeholder and show QR code
        imgBox.querySelector('.qr-placeholder').style.display = 'none';
        qrImg.style.display = 'block';
        
        // Add show animation
        imgBox.style.border = '2px solid #6a11cb';
        imgBox.style.boxShadow = '0 10px 25px rgba(106, 17, 203, 0.2)';
        
        // Enable download button
        downloadBtn.disabled = false;
        
        // Reset button
        generateBtn.innerHTML = '<i class="fas fa-bolt"></i><span>Generate QR Code</span>';
        generateBtn.disabled = false;
        
        // Show success notification
        showNotification("QR code generated successfully!");
    };
    
    // Handle image loading error
    qrImg.onerror = () => {
        showNotification("Failed to generate QR code. Please try again.", "error");
        
        // Reset button
        generateBtn.innerHTML = '<i class="fas fa-bolt"></i><span>Generate QR Code</span>';
        generateBtn.disabled = false;
    };
}

// Clear QR Code function
function clearQRCode() {
    qrImg.src = "";
    qrImg.style.display = "none";
    imgBox.querySelector('.qr-placeholder').style.display = 'flex';
    imgBox.style.border = '2px dashed #d1d7ff';
    imgBox.style.boxShadow = 'none';
    downloadBtn.disabled = true;
}

// Download QR Code function
function downloadQRCode() {
    if (!qrImg.src || qrImg.src === "") {
        showNotification("No QR code to download", "error");
        return;
    }
    
    // Create a temporary link element
    const link = document.createElement('a');
    link.href = qrImg.src;
    link.download = `qr-code-${Date.now()}.png`;
    
    // Append to body, click, and remove
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Show download notification
    showNotification("QR code downloaded!");
}

// Show notification function
function showNotification(message, type = "success") {
    notification.querySelector('p').textContent = message;
    
    // Set color based on type
    if (type === "error") {
        notification.style.background = "linear-gradient(135deg, #ff6b6b, #ff4757)";
    } else {
        notification.style.background = "linear-gradient(135deg, #20c997, #0ca678)";
    }
    
    // Show notification
    notification.classList.add("show");
    
    // Hide after 3 seconds
    setTimeout(() => {
        notification.classList.remove("show");
    }, 3000);
}

// Initialize with sample text
window.addEventListener('DOMContentLoaded', () => {
    inputText.value = "https://github.com";
    generateQRCode();
});