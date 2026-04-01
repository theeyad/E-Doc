// Hypertension Risk Predictor JavaScript

// Utility function to get numeric value from input
function num(id) {
    const v = document.getElementById(id).value;
    return v === "" ? null : Number(v);
}

// Main prediction function
async function predict() {
    // Show loading state
    const resultElement = document.getElementById("result");
    const resultSection = document.querySelector(".result-section");
    
    // Clear any previous results and additional info
    const existingInfo = resultSection.querySelector(".additional-info");
    if (existingInfo) {
        existingInfo.remove();
    }
    
    resultSection.classList.add("loading");
    resultElement.innerText = "Analyzing patient data...";
    
    // Collect all form data
    const payload = {
        age: num("age"),
        sex: num("sex"),
        cp: num("cp"),
        trestbps: num("trestbps"),
        chol: num("chol"),
        fbs: num("fbs"),
        restecg: num("restecg"),
        thalach: num("thalach"),
        exang: num("exang"),
        oldpeak: num("oldpeak"),
        slope: num("slope"),
        ca: num("ca"),
        thal: num("thal")
    };

    // Validate all fields are filled
    if (Object.values(payload).some(v => v === null || Number.isNaN(v))) {
        resultSection.classList.remove("loading");
        resultElement.innerText = "Please fill in all fields with valid numbers.";
        resultElement.removeAttribute("data-risk");
        return;
    }

    // Validate ranges for specific fields
    const validationErrors = validateInputs(payload);
    if (validationErrors.length > 0) {
        resultSection.classList.remove("loading");
        resultElement.innerText = "Validation Error: " + validationErrors.join(", ");
        resultElement.removeAttribute("data-risk");
        return;
    }

    try {
        // Make API request to prediction endpoint
        const res = await fetch("http://127.0.0.1:8000/predict", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(payload)
        });

        if (!res.ok) {
            const txt = await res.text();
            throw new Error(txt || "Request failed");
        }

        const data = await res.json();
        
        // Remove loading state
        resultSection.classList.remove("loading");
        
        // Display result with appropriate styling
        const isHighRisk = data.prediction === 1;
        const riskLevel = isHighRisk ? "High Risk" : "Low Risk";
        const riskIcon = isHighRisk ? "⚠️" : "✅";
        const probability = (data.probability * 100).toFixed(2);
        
        resultElement.innerText = `Prediction: ${riskIcon} ${riskLevel} (Probability: ${probability}%)`;
        resultElement.setAttribute("data-risk", isHighRisk ? "high" : "low");
        
        // Add additional information
        setTimeout(() => {
            if (isHighRisk) {
                showRiskRecommendations();
            } else {
                showPreventionTips();
            }
        }, 1000);
        
    } catch (err) {
        resultSection.classList.remove("loading");
        resultElement.innerText = "Error: " + err.message;
        resultElement.removeAttribute("data-risk");
        
        // Remove any existing additional info on error
        const additionalInfo = resultSection.querySelector(".additional-info");
        if (additionalInfo) {
            additionalInfo.remove();
        }
    }
}

// Input validation function
function validateInputs(payload) {
    const errors = [];
    
    if (payload.age < 0 || payload.age > 120) {
        errors.push("Age must be between 0 and 120");
    }
    
    if (payload.sex !== 0 && payload.sex !== 1) {
        errors.push("Sex must be 0 (female) or 1 (male)");
    }
    
    if (payload.fbs !== 0 && payload.fbs !== 1) {
        errors.push("Fasting Blood Sugar must be 0 or 1");
    }
    
    if (payload.exang !== 0 && payload.exang !== 1) {
        errors.push("Exercise Angina must be 0 or 1");
    }
    
    if (payload.ca < 0 || payload.ca > 4) {
        errors.push("Number of vessels colored must be between 0 and 4");
    }
    
    if (payload.trestbps < 50 || payload.trestbps > 300) {
        errors.push("Resting BP should be between 50 and 300");
    }
    
    if (payload.chol < 100 || payload.chol > 600) {
        errors.push("Cholesterol should be between 100 and 600");
    }
    
    if (payload.thalach < 50 || payload.thalach > 250) {
        errors.push("Max Heart Rate should be between 50 and 250");
    }
    
    return errors;
}



// Show recommendations for high-risk patients
function showRiskRecommendations() {
    const recommendations = [
        "Consult with a cardiologist immediately",
        "Monitor blood pressure regularly",
        "Consider lifestyle modifications",
        "Discuss medication options with your doctor"
    ];
    
    showAdditionalInfo("High Risk Recommendations:", recommendations, "warning");
}

// Show prevention tips for low-risk patients
function showPreventionTips() {
    const tips = [
        "Maintain regular exercise routine",
        "Follow a heart-healthy diet",
        "Monitor blood pressure annually",
        "Avoid smoking and excessive alcohol"
    ];
    
    showAdditionalInfo("Prevention Tips:", tips, "success");
}

// Helper function to show additional information
function showAdditionalInfo(title, items, type) {
    const resultSection = document.querySelector(".result-section");
    
    // Remove any existing additional info
    const existingInfo = resultSection.querySelector(".additional-info");
    if (existingInfo) {
        existingInfo.remove();
    }
    
    const infoDiv = document.createElement("div");
    infoDiv.className = `additional-info ${type}`;
    infoDiv.style.marginTop = "1.5rem";
    infoDiv.style.padding = "1rem";
    infoDiv.style.borderRadius = "8px";
    infoDiv.style.fontSize = "0.95rem";
    infoDiv.style.textAlign = "left";
    
    if (type === "warning") {
        infoDiv.style.background = "rgba(220, 53, 69, 0.1)";
        infoDiv.style.border = "1px solid rgba(220, 53, 69, 0.2)";
        infoDiv.style.color = "var(--danger)";
    } else {
        infoDiv.style.background = "rgba(40, 167, 69, 0.1)";
        infoDiv.style.border = "1px solid rgba(40, 167, 69, 0.2)";
        infoDiv.style.color = "var(--success)";
    }
    
    const titleElement = document.createElement("h4");
    titleElement.innerText = title;
    titleElement.style.margin = "0 0 0.5rem 0";
    titleElement.style.fontSize = "1.1rem";
    
    const listElement = document.createElement("ul");
    listElement.style.margin = "0";
    listElement.style.paddingLeft = "1.2rem";
    
    items.forEach(item => {
        const listItem = document.createElement("li");
        listItem.innerText = item;
        listItem.style.marginBottom = "0.3rem";
        listElement.appendChild(listItem);
    });
    
    infoDiv.appendChild(titleElement);
    infoDiv.appendChild(listElement);
    resultSection.appendChild(infoDiv);
    
    // Animate in
    infoDiv.style.opacity = "0";
    infoDiv.style.transform = "translateY(10px)";
    infoDiv.style.transition = "all 0.3s ease";
    
    setTimeout(() => {
        infoDiv.style.opacity = "1";
        infoDiv.style.transform = "translateY(0)";
    }, 100);
}

// Form reset function
function resetForm() {
    const form = document.querySelector(".predictor-form");
    const inputs = form.querySelectorAll("input");
    
    inputs.forEach(input => {
        input.value = "";
    });
    
    const resultElement = document.getElementById("result");
    const resultSection = document.querySelector(".result-section");
    
    resultElement.innerText = "";
    resultElement.removeAttribute("data-risk");
    resultSection.classList.remove("loading");
    
    // Remove additional info
    const additionalInfo = resultSection.querySelector(".additional-info");
    if (additionalInfo) {
        additionalInfo.remove();
    }
}

// Initialize page
document.addEventListener("DOMContentLoaded", function() {
    // Add form validation on input
    const inputs = document.querySelectorAll("input[type='number']");
    
    inputs.forEach(input => {
        input.addEventListener("input", function() {
            // Remove any previous error styling
            this.style.borderColor = "";
            
            // Clear results when inputs change
            const resultElement = document.getElementById("result");
            if (resultElement.innerText && !resultElement.innerText.includes("Analyzing")) {
                resultElement.innerText = "";
                resultElement.removeAttribute("data-risk");
                
                // Remove additional info
                const additionalInfo = document.querySelector(".additional-info");
                if (additionalInfo) {
                    additionalInfo.remove();
                }
            }
        });
        
        // Add enter key support
        input.addEventListener("keypress", function(e) {
            if (e.key === "Enter") {
                predict();
            }
        });
    });
    
    // Add reset button if needed
    const formActions = document.querySelector(".form-actions");
    const resetBtn = document.createElement("button");
    resetBtn.className = "btn btn-secondary";
    resetBtn.type = "button";
    resetBtn.innerText = "Reset Form";
    resetBtn.style.marginLeft = "1rem";
    resetBtn.onclick = resetForm;
    
    // Style the reset button
    resetBtn.style.background = "var(--text-muted)";
    resetBtn.style.color = "var(--text-light)";
    
    formActions.appendChild(resetBtn);
    
    console.log("Hypertension Risk Predictor initialized successfully");
});