// Add arrays of quotes
export const UPSC_QUOTES = [
  "Discipline clears the mind.",
  "Small daily improvements are the key to staggering long-term results.",
  "Success is the sum of small efforts, repeated day in and day out.",
  "You don't have to be extreme, just consistent.",
  "Focus on the syllabus, ignore the noise.",
  "It is not about perfect. It is about effort.",
  "Sweat more in practice, bleed less in war.",
  "Your future is created by what you do today, not tomorrow.",
  "Revision is the mother of memory.",
  "Every mountain is climbed one step at a time.",
  "Stay focused, stay disciplined, stay consistent.",
  "Doubt kills more dreams than failure ever will.",
  "Read less, revise more.",
  "An ounce of practice is worth more than tons of preaching.",
  "Success demands singleness of purpose.",
  "Don't stop when you're tired. Stop when you're done.",
  "Direction is more important than speed.",
  "Clarity is power.",
  "Consistency is what transforms average into excellence.",
  "Commitment means staying loyal to what you said long after the mood left you."
];

// Simple hash function for consistent random based on date string
export const getQuoteForDate = (dateString) => {
  let hash = 0;
  for (let i = 0; i < dateString.length; i++) {
    hash = dateString.charCodeAt(i) + ((hash << 5) - hash);
  }
  // Math.abs to handle negative hash values
  const index = Math.abs(hash) % UPSC_QUOTES.length;
  return UPSC_QUOTES[index];
};
