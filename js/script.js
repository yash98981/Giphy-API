console.log("script.js loaded");
const endpoint = "https://api.giphy.com/v1/gifs/search?api_key=KJ41ZPgWT35Uioho6Tu2qLdYvfIPpZT8&q=cats&limit=25&offset=0&rating=g&lang=en&bundle=messaging_non_clips"

async function fetchGifs() {
    const response = await fetch(endpoint);
    const data = await response.json();
    const images = data.data.map(gif => const endpoint = "https://api.giphy.com/v1/gifs/search?api_key=KJ41ZPgWT35Uioho6Tu2qLdYvfIPpZT8&q=cats&limit=25&offset=0&rating=g&lang=en&bundle=messaging_non_clips"
);
    console.log(images); // shows array of GIF URLs
}

fetchGifs();
