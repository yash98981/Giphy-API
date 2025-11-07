
const apiKey = "KJ41ZPgWT35Uioho6Tu2qLdYvfIPpZT8";
const baseUrl = "https://api.giphy.com/v1/gifs/search";
const fetchBtn = document.getElementById("fetch-gif-btn");
const searchInput = document.getElementById("search-input");
const gifContainer = document.getElementById("gif-container");


async function fetchGifs(query) {
  
  const endpoint = `${baseUrl}?api_key=${apiKey}&q=${encodeURIComponent(query)}&limit=25&offset=0&rating=g&lang=en&bundle=messaging_non_clips`;
  const response = await fetch(endpoint);
  const data = await response.json();

  return data.data.map(gif => gif.images.original.url);
}


fetchBtn.addEventListener("click", async () => {
  
  const searchTerm = searchInput.value.trim() || "cats";

 
  gifContainer.innerHTML = "<div class='text-center col-12'><em>Loading...</em></div>";

  try {
    const images = await fetchGifs(searchTerm);
    gifContainer.innerHTML = ""; 
    if (images.length === 0) {
      gifContainer.innerHTML = "<div class='col-12 text-center'>No GIFs found.</div>";
    } else {
      images.forEach(url => {
        gifContainer.innerHTML += `<img src="${url}" class="col-3 mb-3 img-fluid" alt="GIF">`;
      });
    }
  } catch (err) {
    gifContainer.innerHTML = "<div class='col-12 text-danger text-center'>Error loading GIFs.</div>";
  }
});


window.addEventListener("DOMContentLoaded", async () => {
  gifContainer.innerHTML = "<div class='text-center col-12'><em>Loading...</em></div>";
  try {
    const images = await fetchGifs("cats");
    gifContainer.innerHTML = "";
    images.forEach(url => {
      gifContainer.innerHTML += `<img src="${url}" class="col-3 mb-3 img-fluid" alt="GIF">`;
    });
  } catch (err) {
    gifContainer.innerHTML = "<div class='col-12 text-danger text-center'>Error loading GIFs.</div>";
  }
});
