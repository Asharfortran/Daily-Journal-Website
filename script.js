let editIndex = -1;

// Pre-populate sample entries for review/list page only
function prefillSampleEntries() {
  const existingEntries = JSON.parse(localStorage.getItem('journalEntries'));
  if (!existingEntries || existingEntries.length === 0) {
    const sampleEntries = [
      {
        date: "2025-10-01",
        mood: "happy",
        text: "Had a great day learning new coding concepts!",
        sentiment: "Positive",
        tags: "learning, coding"
      },
      {
        date: "2025-10-03",
        mood: "sad",
        text: "Felt a bit overwhelmed with assignments due soon.",
        sentiment: "Negative",
        tags: "stress, assignments"
      },
      {
        date: "2025-10-05",
        mood: "excited",
        text: "Excited to start a new project with friends!",
        sentiment: "Positive",
        tags: "project, teamwork"
      }
    ];
    localStorage.setItem('journalEntries', JSON.stringify(sampleEntries));
  }
}

// Save or update an entry (only called on entry page: journal.html or entry.html)
function saveEntry() {
  const entryDate = document.getElementById("entryDate")?.value || document.getElementById("date")?.value;
  const mood = document.getElementById("mood").value;
  const entryText = document.getElementById("entryText")?.value || document.getElementById("journalEntry")?.value;
  const tags = document.getElementById("tags").value;

  if (!entryDate || !mood || !entryText) {
    alert("Please fill out all fields.");
    return;
  }

  const sentiment = analyzeSentiment(entryText);

  if (document.getElementById("sentimentResult")) {
    document.getElementById("sentimentResult").innerHTML = `Sentiment: ${sentiment}`;
  }

  if (editIndex > -1) {
    updateEntry(editIndex, { date: entryDate, mood, text: entryText, sentiment, tags });
    editIndex = -1;
    document.getElementById("saveButton").textContent = "Save Entry";
  } else {
    const journalEntry = { date: entryDate, mood, text: entryText, sentiment, tags };
    saveToLocalStorage(journalEntry);
  }

  if (document.getElementById("journalForm")) {
    document.getElementById("journalForm").reset();
  }
  
  // Redirect to journalList.html after saving entry, where entries will be listed
  window.location.href = "journalList.html";
}

function analyzeSentiment(text) {
  const positiveWords = ['happy', 'great', 'good', 'excited', 'wonderful'];
  const negativeWords = ['sad', 'bad', 'angry', 'upset', 'terrible'];
  const textLower = text.toLowerCase();
  let sentiment = 'Neutral';

  positiveWords.forEach(word => { if (textLower.includes(word)) sentiment = 'Positive'; });
  negativeWords.forEach(word => { if (textLower.includes(word)) sentiment = 'Negative'; });

  return sentiment;
}

function saveToLocalStorage(entry) {
  let journalEntries = JSON.parse(localStorage.getItem('journalEntries')) || [];
  journalEntries.push(entry);
  localStorage.setItem('journalEntries', JSON.stringify(journalEntries));
}

function updateEntry(index, updatedEntry) {
  let journalEntries = JSON.parse(localStorage.getItem('journalEntries')) || [];
  journalEntries[index] = updatedEntry;
  localStorage.setItem('journalEntries', JSON.stringify(journalEntries));
}

function deleteEntry(index) {
  let journalEntries = JSON.parse(localStorage.getItem('journalEntries')) || [];
  journalEntries.splice(index, 1);
  localStorage.setItem('journalEntries', JSON.stringify(journalEntries));
  displayEntries(); // Refresh list after deletion on journalList.html
}

// Show entries with Edit/Delete on journalList.html
function displayEntries() {
  const journalEntries = JSON.parse(localStorage.getItem('journalEntries')) || [];
  const journalDiv = document.getElementById("journalEntries");
  if (!journalDiv) return;

  journalDiv.innerHTML = "";

  if (journalEntries.length === 0) {
    journalDiv.innerHTML = "<p>No journal entries yet.</p>";
    return;
  }

  journalEntries.forEach((entry, index) => {
    const entryDiv = document.createElement("div");
    entryDiv.classList.add("journal-entry");

    const tagList = (entry.tags || "").split(",").map(tag => tag.trim()).filter(tag => tag);
    const tagHTML = tagList.length
      ? `<div class='tags'>${tagList.map(tag => `<span>${tag}</span>`).join('')}</div>`
      : "<div class='tags'><span>No tags</span></div>";

    entryDiv.innerHTML = `
      <h3>${entry.date} - Mood: ${entry.mood} (${entry.sentiment})</h3>
      <p>${entry.text}</p>
      <p><strong>Tags:</strong></p>
      ${tagHTML}
      <button class="edit" onclick="editEntry(${index})">Edit</button>
      <button class="delete" onclick="deleteEntry(${index})">Delete</button>
    `;
    journalDiv.appendChild(entryDiv);
  });
}

function editEntry(index) {
  sessionStorage.setItem('editIndex', index);
  window.location.href = 'journal.html';
}

function goBack() {
  window.location.href = 'index.html';
}

// On load:
document.addEventListener('DOMContentLoaded', function() {
  // On journalList.html: Prefill samples (only if empty) and show entries
  if (document.getElementById('journalEntries') && !document.getElementById('journalForm')) {
    prefillSampleEntries();
    displayEntries();
  }

  // On entry/journal.html: Prefill edit values from session if editing
  if (document.getElementById("journalForm") && sessionStorage.getItem('editIndex')) {
    let journalEntries = JSON.parse(localStorage.getItem('journalEntries')) || [];
    let index = parseInt(sessionStorage.getItem('editIndex'));
    let entry = journalEntries[index];
    if (entry) {
      document.getElementById("date").value = entry.date;
      document.getElementById("mood").value = entry.mood;
      document.getElementById("journalEntry").value = entry.text;
      document.getElementById("tags").value = entry.tags || "";
      editIndex = index;
      document.getElementById("saveButton").textContent = "Update Entry";
    }
    // Clear session flag after prefilling
    sessionStorage.removeItem('editIndex');
  }

  // Wire up save for entry page
  if (document.getElementById("journalForm")) {
    document.getElementById('journalForm').onsubmit = function(e) {
      e.preventDefault();
      saveEntry();
    };
  }
});
