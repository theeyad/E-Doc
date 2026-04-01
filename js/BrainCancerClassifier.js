const fileInput = document.getElementById('file');
const fileLabel = document.querySelector('.file-input-label');
const previewImg = document.getElementById('preview');
const resultEl   = document.getElementById('result');
const probsTbl   = document.getElementById('probs');
const probsBody  = document.getElementById('probs-body');

// Enhanced file input handling
fileInput.addEventListener('change', handleFileSelect);

// Drag and drop functionality
fileLabel.addEventListener('dragover', handleDragOver);
fileLabel.addEventListener('dragleave', handleDragLeave);
fileLabel.addEventListener('drop', handleDrop);

function handleFileSelect(e) {
  const file = e.target.files?.[0] || e.dataTransfer?.files?.[0];
  if (file) {
    updateFileInputUI(file);
    const url = URL.createObjectURL(file);
    previewImg.src = url;
    previewImg.style.display = 'block';
  }
}

function handleDragOver(e) {
  e.preventDefault();
  fileLabel.classList.add('dragover');
}

function handleDragLeave(e) {
  e.preventDefault();
  fileLabel.classList.remove('dragover');
}

function handleDrop(e) {
  e.preventDefault();
  fileLabel.classList.remove('dragover');
  
  const files = e.dataTransfer.files;
  if (files.length > 0) {
    fileInput.files = files;
    handleFileSelect(e);
  }
}

function updateFileInputUI(file) {
  const iconEl = fileLabel.querySelector('.file-input-icon');
  const textEl = fileLabel.querySelector('.file-input-text');
  const subtextEl = fileLabel.querySelector('.file-input-subtext');
  
  fileLabel.classList.add('has-file');
  iconEl.textContent = '✅';
  textEl.textContent = file.name;
  subtextEl.textContent = `File size: ${(file.size / 1024 / 1024).toFixed(2)} MB`;
}

async function predict() {
  const file = fileInput.files?.[0];
  if (!file) {
    resultEl.textContent = "Please choose an image first.";
    return;
  }

  const form = new FormData();
  form.append("file", file);

  try {
    const res = await fetch("http://127.0.0.1:8000/predict-image", {
      method: "POST",
      body: form
    });

    if (!res.ok) {
      const txt = await res.text();
      throw new Error(txt || "Request failed");
    }

    const data = await res.json();
    resultEl.textContent = 
      `Prediction: ${data.predicted_class} (Prob: ${(data.probability*100).toFixed(2)}%)`;

    // Fill table
    probsBody.innerHTML = "";
    const entries = Object.entries(data.all_probabilities)
      .sort((a,b) => b[1]-a[1]);
    for (const [cls, p] of entries) {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td>${cls}</td><td>${(p*100).toFixed(2)}%</td>`;
      probsBody.appendChild(tr);
    }
    probsTbl.style.display = "table";
  } catch (err) {
    resultEl.textContent = "Error: " + err.message;
  }
}