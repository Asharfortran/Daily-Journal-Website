document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('nextBtn').onclick = function() {
    const date = document.getElementById('date').value;
    const mood = document.getElementById('mood').value;
    const tags = document.getElementById('tags').value;
    if (!date || !mood) {
      alert("Please fill out Date and Mood!");
      return;
    }
    sessionStorage.setItem('journalMeta', JSON.stringify({ date, mood, tags }));
    window.location.href = 'journalEntries.html';
  };
});
