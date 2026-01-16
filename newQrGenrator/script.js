const genBtn = document.getElementById("genBtn");
const copyBtn = document.getElementById("copyBtn");
const downloadBtn = document.getElementById("downloadBtn");
const clearBtn = document.getElementById("clearBtn");

const qrText = document.getElementById("qr-text");
const qrImg = document.getElementById("qr-img");
const imgBox = document.getElementById("img-box");
const hintText = document.getElementById("hintText");

let latestValue = "";

function setLoading(state){
  if(state){
    genBtn.classList.add("loading");
    genBtn.disabled = true;
  }else{
    genBtn.classList.remove("loading");
    genBtn.disabled = false;
  }
}

function showMessage(msg){
  hintText.textContent = msg;
}

function generateQR(){
  const value = qrText.value.trim();

  if(!value){
    imgBox.classList.remove("show");
    copyBtn.disabled = true;
    downloadBtn.disabled = true;
    showMessage("⚠️ Please enter text or a URL first!");
    qrText.focus();
    return;
  }

  setLoading(true);
  showMessage("Generating your QR... ⏳");

  const encoded = encodeURIComponent(value);
  const url = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encoded}`;

  qrImg.onload = () => {
    imgBox.classList.add("show");
    setLoading(false);

    latestValue = value;
    copyBtn.disabled = false;
    downloadBtn.disabled = false;

    showMessage("✅ QR Generated Successfully!");
  };

  qrImg.onerror = () => {
    setLoading(false);
    showMessage("❌ Something went wrong. Try again!");
  };

  qrImg.src = url;
}

genBtn.addEventListener("click", generateQR);

qrText.addEventListener("keydown", (e) => {
  if(e.key === "Enter") generateQR();
});

clearBtn.addEventListener("click", () => {
  qrText.value = "";
  latestValue = "";
  imgBox.classList.remove("show");
  qrImg.src = "";
  copyBtn.disabled = true;
  downloadBtn.disabled = true;
  showMessage("Your QR will appear here ✨");
  qrText.focus();
});

copyBtn.addEventListener("click", async () => {
  if(!latestValue) return;

  try{
    await navigator.clipboard.writeText(latestValue);
    showMessage("📌 Text copied to clipboard!");
  }catch(err){
    showMessage("❌ Copy failed! Try manually.");
  }
});

downloadBtn.addEventListener("click", () => {
  if(!qrImg.src) return;

  const a = document.createElement("a");
  a.href = qrImg.src;
  a.download = "qr-code.png";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);

  showMessage("⬇️ QR Download Started!");
});
