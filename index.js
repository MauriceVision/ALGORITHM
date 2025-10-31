
// The length of the sentence (the number of characters).
// The number of words in the sentence (assuming that the words are separated by a single space).
// The number of vowels in the sentence.
// You have to keep in mind that: 

// Each character will be treated separately.
// The last character is the point.
// Use three variables as counters.

function analyzeSentence(sentence) {
    // Validate that the sentence ends with a point
    if (!sentence.endsWith('.')) {
        throw new Error('The sentence must end with a point.');
    }

    // Initialize counters
    let charCount = 0;
    let wordCount = 0;
    let vowelCount = 0;

    // Count the characters (treating each separately)
    charCount = sentence.split('').length;

    // Count the words by splitting on spaces
    wordCount = sentence.trim().split(' ').length;

    // Count the vowels
    const vowels = ['a', 'e', 'i', 'o', 'u'];
    vowelCount = sentence.toLowerCase().split('').reduce((count, char) => {
        return vowels.includes(char) ? count + 1 : count;
    }, 0);

    return {
        characters: charCount,
        words: wordCount,
        vowels: vowelCount
    };
}

// Test the function
const sentence = "This is a test sentence.";
const analysis = analyzeSentence(sentence);
console.log("Number of characters:", analysis.characters);
console.log("Number of words:", analysis.words);
console.log("Number of vowels:", analysis.vowels);

