const wordText = document.getElementById('word-text');
const newWord = document.getElementById('new-word-btn');

const API_URL = 'https://julius-dictionary-api.vercel.app/api/en-words';

async function getDictionaryWords() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error('Gagal mengambil data');
        }

        const data = await response.json();

        // Data Acak
        const wordsArray = data.words;
        const randomIndex = Math.floor(Math.random() * wordsArray.length);
        const randomWord = wordsArray[randomIndex];
        wordText.textContent = randomWord;
        // console.log('Fetching Success');
        // console.log(data.words);
    } catch (error) {
        console.error('Failed to Fethcing: ', error)
    }
}

newWord.addEventListener('click', getDictionaryWords)
getDictionaryWords();