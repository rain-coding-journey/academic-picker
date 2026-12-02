document.addEventListener("DOMContentLoaded", () => {
  const loginView = document.getElementById("login-view");
  const homeView = document.getElementById("home-view");

  const authForm = document.getElementById("auth-form");
  const authTitle = document.getElementById("auth-title");
  const authSubtitle = document.getElementById("auth-subtitle");
  const nameGroup = document.getElementById("name-group");
  const forgotRow = document.getElementById("forgot-row");
  const authSubmitBtn = document.getElementById("auth-submit-btn");
  const switchAuthText = document.getElementById("switch-auth-text");
  const passwordInput = document.getElementById("password");
  const togglePasswordBtn = document.getElementById("toggle-password");

  let isRegisterMode = false;

  togglePasswordBtn.addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    togglePasswordBtn.style.color = isHidden ? "#4353e8" : "#9ca3af";
  });

  document.addEventListener("click", (e) => {
    if (e.target && e.target.id === "toggle-auth-mode") {
      e.preventDefault();
      isRegisterMode = !isRegisterMode;

      if (isRegisterMode) {
        authTitle.textContent = "Create Account";
        authSubtitle.textContent = "Register to participate in the research survey";
        nameGroup.style.display = "block";
        forgotRow.style.display = "none";
        authSubmitBtn.textContent = "Register";
        switchAuthText.innerHTML = 'Already have an account? <a href="#" id="toggle-auth-mode">Login</a>';
      } else {
        authTitle.textContent = "Welcome Back!";
        authSubtitle.textContent = "Login to access your account";
        nameGroup.style.display = "none";
        forgotRow.style.display = "block";
        authSubmitBtn.textContent = "Login";
        switchAuthText.innerHTML = 'Don\'t have an account? <a href="#" id="toggle-auth-mode">Register</a>';
      }
    }
  });

  document.getElementById("forgot-link").addEventListener("click", (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    alert(
      email
        ? `A password reset link has been sent to ${email}.`
        : "Please enter your email address first to reset your password."
    );
  });

  authForm.addEventListener("submit", (e) => {
    e.preventDefault();
    loginView.style.display = "none";
    homeView.style.display = "flex";
  });

  document.getElementById("profile-btn").addEventListener("click", () => {
    homeView.style.display = "none";
    loginView.style.display = "flex";
    authForm.reset();
  });

  const startSurveyBtn = document.getElementById("start-survey-btn");
  const placeholderBox = document.getElementById("questionnaire-placeholder");
  const surveyForm = document.getElementById("survey-form");
  const surveyResult = document.getElementById("survey-result");
  const questionnaireSub = document.getElementById("questionnaire-sub");

  startSurveyBtn.addEventListener("click", () => {
    placeholderBox.style.display = "none";
    surveyResult.style.display = "none";
    surveyForm.style.display = "block";
    questionnaireSub.textContent = "Please answer the research questions below.";
    surveyForm.scrollIntoView({ behavior: "smooth" });
  });

  surveyForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(surveyForm);
    const strand = formData.get("strand");
    const interest = formData.get("interest");
    const alignment = formData.get("alignment");

    surveyForm.style.display = "none";
    surveyResult.style.display = "block";
    questionnaireSub.textContent = "Response recorded.";

    document.getElementById("result-summary").textContent =
      `Recorded Response — Strand: ${strand} | Career Interest: ${interest} | Alignment: ${alignment}.`;
  });

  document.getElementById("retake-btn").addEventListener("click", () => {
    surveyForm.reset();
    surveyResult.style.display = "none";
    surveyForm.style.display = "block";
    questionnaireSub.textContent = "Please answer the research questions below.";
  });

  const aboutModal = document.getElementById("about-modal");
  document.getElementById("nav-about").addEventListener("click", (e) => {
    e.preventDefault();
    aboutModal.style.display = "flex";
  });

  document.getElementById("close-modal-btn").addEventListener("click", () => {
    aboutModal.style.display = "none";
  });
});