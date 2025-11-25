//global variable for form to acces fields anywhere in code
import Task from "./task";
import { TaskManager } from "./task-manager";
import { TaskForm } from "./task-form";
const taskForm = document.querySelector('[name="taskForm"]');
const formFooter = document.querySelector('[name="formFooter"]');
const formTitle = document.querySelector('[name="formTitle"]');
const submitBtn = document.getElementById("submit");
const taskcontainer = document.querySelector("#task");
const upcomingCards = document.querySelector(".upcomingSection");
const tskbtn = document.getElementById("addTaskBtn");
let resetBtn = document.getElementById("reset");

// Theme functionality
let isDarkTheme = false;

window.addEventListener("load", function () {
  const taskMgr = new TaskManager(taskcontainer, upcomingCards, taskForm);
  const task = new Task();
  const fieldsForm = new TaskForm();
  
  taskForm.addEventListener("input", function (event) {
    fieldsForm.checkValidation(event.target);
  });

  fieldsForm.buttonDefault();
  tskbtn.addEventListener("click", () => {
    formTitle.innerText = "New Task ";
    submitBtn.innerText = "Submit ";
    taskForm.dataset.edited = false;
  });

  // Load saved theme
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    isDarkTheme = true;
    applyDarkTheme();
  }

  // Theme button functionality
  const themeBtn = document.getElementById('themeBtn');
  themeBtn.addEventListener('click', toggleTheme);

  // Home button functionality
  const homeBtn = document.getElementById('homeBtn');
  homeBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Report form submission
  const submitReportBtn = document.getElementById('submitReport');
  submitReportBtn.addEventListener('click', handleReportSubmit);
});

// Toggle theme function
function toggleTheme() {
  isDarkTheme = !isDarkTheme;
  if (isDarkTheme) {
    applyDarkTheme();
    localStorage.setItem('theme', 'dark');
  } else {
    applyLightTheme();
    localStorage.setItem('theme', 'light');
  }
}

// Apply dark theme
function applyDarkTheme() {
  document.body.style.background = '#1a1a1a';
  document.querySelector('.titleHeader').style.backgroundColor = '#0d0d0d';
  document.querySelector('.titleHeader').style.color = '#18a3fc';
  
  const mainSection = document.querySelector('.mainSection');
  if (mainSection) {
    mainSection.style.background = '#2d2d2d';
    mainSection.style.color = '#ffffff';
  }

  // Update cards
  const cards = document.querySelectorAll('.card');
  cards.forEach(card => {
    card.style.background = '#3a3a3a';
    card.style.color = '#ffffff';
  });

  // Update buttons
  const badges = document.querySelectorAll('.doBadge, .progressBadge, .reviewBadge, .doneBadge');
  badges.forEach(badge => {
    badge.style.opacity = '0.9';
  });

  // Update form controls
  const formControls = document.querySelectorAll('.form-control');
  formControls.forEach(control => {
    control.style.backgroundColor = '#2d2d2d';
    control.style.color = '#ffffff';
    control.style.borderColor = '#18a3fc';
  });

  // Update aside
  document.querySelector('aside').style.backgroundColor = '#0d0d0d';
}

// Apply light theme
function applyLightTheme() {
  document.body.style.background = '#e2e1e0';
  document.querySelector('.titleHeader').style.backgroundColor = '#222527';
  document.querySelector('.titleHeader').style.color = '#18a3fc';
  
  const mainSection = document.querySelector('.mainSection');
  if (mainSection) {
    mainSection.style.background = '#fff';
    mainSection.style.color = '#000';
  }

  // Reset cards to original gradient backgrounds
  const cards = document.querySelectorAll('.card');
  cards.forEach((card, index) => {
    card.style.background = '';
    card.style.color = '';
  });

  // Reset buttons
  const badges = document.querySelectorAll('.doBadge, .progressBadge, .reviewBadge, .doneBadge');
  badges.forEach(badge => {
    badge.style.opacity = '1';
  });

  // Reset form controls
  const formControls = document.querySelectorAll('.form-control');
  formControls.forEach(control => {
    control.style.backgroundColor = '';
    control.style.color = '';
    control.style.borderColor = '';
  });

  // Reset aside
  document.querySelector('aside').style.backgroundColor = '#222527';
}

// Handle report submission
function handleReportSubmit() {
  const name = document.getElementById('reportName').value;
  const email = document.getElementById('reportEmail').value;
  const issue = document.getElementById('reportIssue').value;
  const description = document.getElementById('reportDescription').value;

  if (!name || !email || !description) {
    alert('Please fill in all required fields!');
    return;
  }

  // Validate email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert('Please enter a valid email address!');
    return;
  }

  // Save report to localStorage (in real app, this would be sent to a server)
  const report = {
    name,
    email,
    issue,
    description,
    timestamp: new Date().toISOString()
  };

  const reports = JSON.parse(localStorage.getItem('reports') || '[]');
  reports.push(report);
  localStorage.setItem('reports', JSON.stringify(reports));

  // Show success message
  alert(`Thank you, ${name}! Your report has been submitted successfully. We'll review it soon.`);

  // Clear form
  document.getElementById('reportForm').reset();

  // Close modal
  $('#reportModal').modal('hide');
}
