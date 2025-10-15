document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('backBtn').onclick = function() {
    window.location.href = 'journal.html';
  };

  document.getElementById('journalForm').onsubmit = function(e) {
    e.preventDefault();
    const entryText = document.getElementById('journalEntry').value.trim();
    if (!entryText) {
      alert('Please write something!');
      return false;
    }
    // Get meta from session
    const meta = JSON.parse(sessionStorage.getItem('journalMeta') || '{}');
    if (!meta.date || !meta.mood) {
      alert('Meta info missing. Please fill meta fields.');
      window.location.href = 'journal.html';
      return;
    }
    // Save full entry
    const sentiment = analyzeSentiment(entryText);
    const journalEntries = JSON.parse(localStorage.getItem('journalEntries') || '[]');
    journalEntries.push({
      date: meta.date,
      mood: meta.mood,
      tags: meta.tags,
      text: entryText,
      sentiment
    });
    localStorage.setItem('journalEntries', JSON.stringify(journalEntries));
    sessionStorage.removeItem('journalMeta');
    document.getElementById('journalForm').reset();
    window.location.href = 'journalList.html';
  };
});

function analyzeSentiment(text) {
  const positive = ['happy', 'great', 'good', 'excited', 'wonderful'];
  const negative = ['sad', 'bad', 'angry', 'upset', 'terrible'];
  const t = text.toLowerCase();
  if (positive.some(word=>t.includes(word))) return "Positive";
  if (negative.some(word=>t.includes(word))) return "Negative";
  return "Neutral";
}
