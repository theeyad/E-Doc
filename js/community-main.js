// Community Main Page JavaScript

// Add scroll-based animations
function initializeScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-in");
      }
    });
  }, observerOptions);

  // Observe sections for animation
  const sections = document.querySelectorAll(".section");
  sections.forEach((section) => {
    observer.observe(section);
  });
}

// Sample data for demonstration
const sampleQuestions = [
  {
    id: 1,
    author: "Sarah Johnson",
    specialty: "Allergy",
    title:
      "What are some effective strategies for managing seasonal allergies?",
    content:
      "Every spring, I suffer terribly from seasonal allergies. Antihistamines help somewhat but not completely. What other strategies might help me manage my symptoms more effectively?",
    responses: 3,
    timeAgo: "1 week ago",
    status: "Answered",
    avatar: "user",
  },
  {
    id: 2,
    author: "Michael Davis",
    specialty: "Ophthalmology",
    title: "What's causing my persistent dry eyes?",
    content:
      "For the past few months, I've had constantly dry, irritated eyes. Eye drops provide temporary relief but the problem persists. What could be causing this and should I see a specialist?",
    responses: 1,
    timeAgo: "4 days ago",
    status: "Answered",
    avatar: "user",
  },
  {
    id: 3,
    author: "John Anderson",
    specialty: "Cardiology",
    title: "What's the recommended target heart rate during exercise?",
    content:
      "I've been trying to improve my cardiovascular health by exercising more regularly. I've heard that keeping your heart rate within a certain range during exercise is important, but I'm not sure what that range should be. Does it vary by age?",
    responses: 3,
    timeAgo: "2 days ago",
    status: "Answered",
    avatar: "user",
  },
  {
    id: 4,
    author: "Maria Rodriguez",
    specialty: "Dermatology",
    title: "Is it normal for moles to change color slightly over time?",
    content:
      "I have a mole on my back that seems to have become slightly darker over the past few months. There are no other changes in size or shape. Should I be concerned, or is this a normal occurrence?",
    responses: 1,
    timeAgo: "1 week ago",
    status: "Answered",
    avatar: "user",
  },
];

const sampleNews = [
  {
    id: 1,
    category: "Heart Health",
    title: "New Research Shows Promise in Early Heart Disease Detection",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    date: "March 15, 2025",
    readTime: "5 min read",
    image: "New Research on Heart Disease",
    author: "Dr. Michael Chen",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },
  {
    id: 2,
    category: "Mental Health",
    title: "Mental Health Awareness: Breaking the Stigma",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
    date: "March 10, 2025",
    readTime: "4 min read",
    image: "Mental Health Awareness",
    author: "Dr. Sarah Williams",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  },
  {
    id: 3,
    category: "Infectious Disease",
    title: "COVID-19: New Variant Information and Precautions",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
    date: "March 5, 2025",
    readTime: "6 min read",
    image: "COVID-19 Updates",
    author: "Dr. James Rodriguez",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  },
  {
    id: 4,
    category: "Respiratory",
    title: "Understanding Chest X-Ray Interpretation Techniques",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
    date: "March 12, 2025",
    readTime: "7 min read",
    image: "Chest X-Ray Techniques",
    author: "Dr. Emily Johnson",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
  },
];

const sampleVideos = [
  {
    id: 1,
    title: "Understanding Blood Pressure: What the Numbers Mean",
    author: "Dr. Sarah Johnson",
    duration: "12:45",
    views: "8.5K views",
    category: "general",
    thumbnail: "Understanding Blood Pressure",
  },
  {
    id: 2,
    title: "5 Effective Stress Management Techniques",
    author: "Dr. Michael Chen",
    duration: "18:32",
    views: "12.3K views",
    category: "mental",
    thumbnail: "Stress Management Techniques",
  },
  {
    id: 3,
    title: "Healthy Eating Habits for Busy Professionals",
    author: "Dr. Emily Williams",
    duration: "15:10",
    views: "6.7K views",
    category: "fitness",
    thumbnail: "Healthy Eating Habits",
  },
  {
    id: 4,
    title: "How to Improve Your Sleep Quality",
    author: "Dr. James Wilson",
    duration: "20:45",
    views: "9.2K views",
    category: "general",
    thumbnail: "Sleep Quality Improvement",
  },
];

// DOM Elements
const questionsContainer = document.getElementById("questionsContainer");
const newsGrid = document.getElementById("newsGrid");
const videosGrid = document.getElementById("videosGrid");
const loadMoreQuestionsBtn = document.getElementById("loadMoreQuestions");

const categoryBtns = document.querySelectorAll(".category-btn");

// State
let currentVideoCategory = "all";
let questionsLoaded = 0;
const questionsPerLoad = 2;
let showingAllQuestions = false;

// Initialize page
document.addEventListener("DOMContentLoaded", function () {
  loadQuestions();
  loadNews();
  loadVideos();
  setupEventListeners();
  setupVideoCategories();
  setupModalFunctionality();
  initializeScrollAnimations();
});

// Load questions
function loadQuestions() {
  const questionsToShow = sampleQuestions.slice(
    questionsLoaded,
    questionsLoaded + questionsPerLoad
  );

  questionsToShow.forEach((question) => {
    const questionElement = createQuestionElement(question);
    questionsContainer.appendChild(questionElement);
  });

  questionsLoaded += questionsToShow.length;

  if (questionsLoaded >= sampleQuestions.length) {
    loadMoreQuestionsBtn.textContent = "Load Less Questions";
    showingAllQuestions = true;
  }


}

// Load less questions
function loadLessQuestions() {
  // Remove extra questions, keep only the first questionsPerLoad
  const questionCards = questionsContainer.querySelectorAll(".question-card");
  for (let i = questionsPerLoad; i < questionCards.length; i++) {
    questionCards[i].remove();
  }

  questionsLoaded = questionsPerLoad;
  loadMoreQuestionsBtn.textContent = "Load More Questions";
  showingAllQuestions = false;
}

// Create question element
function createQuestionElement(question) {
  const questionDiv = document.createElement("div");
  questionDiv.className = "question-card";

  questionDiv.innerHTML = `
        <div class="question-header">
            <div class="question-author">
              <div class="author-details">
                <div class="author-avatar">
                    <i class="fas fa-user"></i>
                </div>
                    <span class="specialty-tag">${question.specialty}</span>
              </div>
                <div class="author-info">
                    <h4>${question.author}</h4>
                </div>
            </div>
        </div>
        <div class="question-content">
            <h3>${question.title}</h3>
            <p>${question.content}</p>
        </div>
        <div class="question-status">
            <div class="question-stats">
                        <span><i class="fas fa-comments"></i> ${
                          question.responses
                        } responses</span>
                <span><i class="fas fa-clock"></i> Posted ${
                  question.timeAgo
                }</span>
            </div>
                <span class="status-badge ${question.status.toLowerCase()}">${
    question.status
  }</span>
            </div>
    `;

  return questionDiv;
}

// Load news articles
function loadNews() {
  sampleNews.forEach((article) => {
    const newsElement = createNewsElement(article);
    newsGrid.appendChild(newsElement);
  });


}

// Create news element
function createNewsElement(article) {
  const newsDiv = document.createElement("div");
  newsDiv.className = "news-card";

  newsDiv.innerHTML = `
        <div class="news-image">
            <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjVGNUY1Ii8+Cjx0ZXh0IHg9IjE1MCIgeT0iMTAwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTk5IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiPiR7YXJ0aWNsZS5pbWFnZX08L3RleHQ+Cjwvc3ZnPg==" alt="${article.title}">
            <div class="news-category">${article.category}</div>
        </div>
        <div class="news-content">
            <h3>${article.title}</h3>
            <p>${article.excerpt}</p>
            <div class="news-meta">
                <span><i class="fas fa-calendar"></i> ${article.date}</span>
                <a href="#" class="read-more">Read More</a>
            </div>
        </div>
    `;

  return newsDiv;
}

// Load videos
function loadVideos() {
  const filteredVideos =
    currentVideoCategory === "all"
      ? sampleVideos
      : sampleVideos.filter((video) => video.category === currentVideoCategory);

  videosGrid.innerHTML = "";

  filteredVideos.forEach((video) => {
    const videoElement = createVideoElement(video);
    videosGrid.appendChild(videoElement);
  });


}

// Create video element
function createVideoElement(video) {
  const videoDiv = document.createElement("div");
  videoDiv.className = "video-card";

  videoDiv.innerHTML = `
        <div class="video-thumbnail">
            <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjVGNUY1Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iMzAiIGZpbGw9IiM0Mjg1RjQiLz4KPHBvbHlnb24gcG9pbnRzPSIxNDAsODUgMTQwLDExNSAxNjUsMTAwIiBmaWxsPSJ3aGl0ZSIvPgo8dGV4dCB4PSIxNTAiIHk9IjE3MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk5OSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEyIj4ke3ZpZGVvLnRodW1ibmFpbH08L3RleHQ+Cjwvc3ZnPg==" alt="${video.title}">
            <div class="video-duration">${video.duration}</div>
        </div>
        <div class="video-info">
            <h3>${video.title}</h3>
            <div class="video-meta">
                <span class="video-author">${video.author}</span>
                <span class="video-views">${video.views}</span>
            </div>
        </div>
    `;

  return videoDiv;
}

// Setup event listeners
function setupEventListeners() {
  // Load more/less questions toggle
  loadMoreQuestionsBtn.addEventListener("click", function () {
    if (showingAllQuestions) {
      loadLessQuestions();
    } else {
      loadQuestions();
    }
  });

  // Video category filters
  categoryBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      categoryBtns.forEach((b) => b.classList.remove("active"));
      this.classList.add("active");
      currentVideoCategory = this.dataset.category;
      loadVideos();
    });
  });
}

// Modal functionality
function setupModalFunctionality() {
  const chatWidget = document.getElementById("chatWidget");
  const modalOverlay = document.getElementById("modalOverlay");
  const modalClose = document.getElementById("modalClose");
  const modalCancelBtn = document.getElementById("modalCancelBtn");
  const modalPostBtn = document.getElementById("modalPostBtn");
  const postTypeSelector = document.querySelectorAll('input[name="postType"]');
  const modalVideoUpload = document.getElementById("modalVideoUpload");
  const modalArticleContent = document.getElementById("modalArticleContent");

  // Setup upload area functionality
  setupUploadArea();

  // Open modal when chat widget is clicked
  if (chatWidget) {
    chatWidget.addEventListener("click", function () {
      openModal();
    });
  }

  // Close modal when close button is clicked
  if (modalClose) {
    modalClose.addEventListener("click", function () {
      closeModal();
    });
  }

  // Close modal when cancel button is clicked
  if (modalCancelBtn) {
    modalCancelBtn.addEventListener("click", function () {
      closeModal();
    });
  }

  // Close modal when clicking outside the modal content
  if (modalOverlay) {
    modalOverlay.addEventListener("click", function (e) {
      if (e.target === modalOverlay) {
        closeModal();
      }
    });
  }

  // Handle post type selection in modal
  postTypeSelector.forEach((radio) => {
    radio.addEventListener("change", function () {
      if (this.value === "video") {
        modalVideoUpload.style.display = "block";
        modalArticleContent.style.display = "none";
      } else {
        modalVideoUpload.style.display = "none";
        modalArticleContent.style.display = "block";
      }
    });
  });

  // Handle post submission in modal
  if (modalPostBtn) {
    modalPostBtn.addEventListener("click", function () {
      const postType = document.querySelector(
        'input[name="postType"]:checked'
      )?.value;
      const title = document.getElementById("modalPostTitle")?.value;
      const description = document.getElementById(
        "modalPostDescription"
      )?.value;

      if (!title || !description) {
        alert("Please fill in all required fields.");
        return;
      }

      // Simulate posting (in real app, this would send to server)
      alert(
        `${postType === "video" ? "Video" : "Article"} posted successfully!`
      );

      // Clear form and close modal
      clearModalForm();
      closeModal();
    });
  }

  // Handle ESC key to close modal
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modalOverlay.classList.contains("active")) {
      closeModal();
    }
  });
}

// Setup upload area functionality
function setupUploadArea() {
  const uploadArea = document.querySelector('.upload-area');
  const fileInput = uploadArea?.querySelector('input[type="file"]');
  
  if (!uploadArea || !fileInput) return;

  // Click to upload
  uploadArea.addEventListener('click', function(e) {
    if (e.target !== fileInput) {
      fileInput.click();
    }
  });

  // File input change
  fileInput.addEventListener('change', function(e) {
    const files = Array.from(e.target.files);
    handleVideoFiles(files);
  });

  // Drag and drop functionality
  uploadArea.addEventListener('dragover', function(e) {
    e.preventDefault();
    uploadArea.classList.add('drag-over');
  });

  uploadArea.addEventListener('dragleave', function(e) {
    e.preventDefault();
    uploadArea.classList.remove('drag-over');
  });

  uploadArea.addEventListener('drop', function(e) {
    e.preventDefault();
    uploadArea.classList.remove('drag-over');
    
    const files = Array.from(e.dataTransfer.files);
    handleVideoFiles(files);
  });
}

// Handle video files
function handleVideoFiles(files) {
  const uploadArea = document.querySelector('.upload-area');
  
  if (files.length === 0) return;
  
  const file = files[0];
  
  // Validate file type
  if (!file.type.startsWith('video/')) {
    alert('Please select a valid video file.');
    return;
  }
  
  
  
  // Update upload area display
  uploadArea.innerHTML = `
    <i class="fas fa-check-circle" style="color: #4CAF50;"></i>
    <p><strong>${file.name}</strong></p>
    <small>Size: ${(file.size / 1024 / 1024).toFixed(2)} MB</small>
  `;
  
  // Store selected file for later use
  uploadArea.dataset.selectedFile = file.name;
}

// Open modal function
function openModal() {
  const modalOverlay = document.getElementById("modalOverlay");
  if (modalOverlay) {
    modalOverlay.classList.add("active");
    document.body.classList.add("modal-open");
  }
}

// Close modal function
function closeModal() {
  const modalOverlay = document.getElementById("modalOverlay");
  if (modalOverlay) {
    modalOverlay.classList.remove("active");
    document.body.classList.remove("modal-open");
  }
}

// Clear modal form function
function clearModalForm() {
  const modalPostTitle = document.getElementById("modalPostTitle");
  const modalPostDescription = document.getElementById("modalPostDescription");
  const modalArticleText = document.getElementById("modalArticleText");
  const modalVideoUpload = document.getElementById("modalVideoUpload");
  const modalArticleContent = document.getElementById("modalArticleContent");

  if (modalPostTitle) modalPostTitle.value = "";
  if (modalPostDescription) modalPostDescription.value = "";
  if (modalArticleText) modalArticleText.value = "";

  // Reset upload area
  const uploadArea = document.querySelector('.upload-area');
  const fileInput = uploadArea?.querySelector('input[type="file"]');
  
  if (fileInput) {
    fileInput.value = '';
  }
  
  if (uploadArea) {
    uploadArea.innerHTML = `
      <i class="fas fa-cloud-upload-alt"></i>
      <p>Click to upload video or drag and drop</p>
      <input type="file" accept="video/*" hidden>
    `;
    uploadArea.classList.remove('drag-over');
    delete uploadArea.dataset.selectedFile;
  }

  // Reset to video type
  const videoRadio = document.querySelector(
    'input[name="postType"][value="video"]'
  );
  if (videoRadio) {
    videoRadio.checked = true;
    if (modalVideoUpload) modalVideoUpload.style.display = "block";
    if (modalArticleContent) modalArticleContent.style.display = "none";
  }
  
  // Re-setup upload area after clearing
  setupUploadArea();
}

// Video category functionality
function setupVideoCategories() {
  const categoryBtns = document.querySelectorAll(".category-btn");

  categoryBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      // Remove active class from all buttons
      categoryBtns.forEach((b) => b.classList.remove("active"));
      // Add active class to clicked button
      this.classList.add("active");

      // Filter videos by category (placeholder functionality)
      const category = this.textContent.trim();
      console.log(`Filtering videos by category: ${category}`);

      // In a real app, this would filter the video grid
      // For now, we'll just show a message
      if (category !== "All") {
        // You could implement actual filtering here
      }
    });
  });
}

// Utility functions
function formatTimeAgo(date) {
  const now = new Date();
  const diffTime = Math.abs(now - date);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 1) return "1 day ago";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 14) return "1 week ago";
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  return `${Math.floor(diffDays / 30)} months ago`;
}

function formatViews(views) {
  if (views >= 1000000) {
    return (views / 1000000).toFixed(1) + "M views";
  } else if (views >= 1000) {
    return (views / 1000).toFixed(1) + "K views";
  }
  return views + " views";
}

// Export functions for potential use in other modules
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    loadQuestions,
    loadNews,
    loadVideos,
    formatTimeAgo,
    formatViews,
  };
}
