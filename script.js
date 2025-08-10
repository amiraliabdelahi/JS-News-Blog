const apikey = "2f0f9023c1fa4128bde77e6c1da288fa";
const container = document.querySelector(".container");
const loader = document.querySelector(".loader");
const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-icon");
const clearButton = document.getElementById("clear-icon");
async function loadDOMContent() {
  try {
    const articles = await fetchNews();
    displayCards(articles);
  } catch (error) {
    console.log("Error to loading data: " + error);
  }
}
searchInput.addEventListener("keyup", async (e) => {
  const query = searchInput.value.trim();
  if (query != "") {
    try {
      const articles = await fetchNews(query);
      displayCards(articles);
    } catch (error) {
      console.log("Error to fetch data: " + error);
    }
  }
  if (e.target.value !== "") {
    clearButton.style.display = "block";
    clearButton.addEventListener("click", async () => {
      e.target.value = "";
      clearButton.style.display = "none";
      const articles = await fetchNews();
      displayCards(articles);
    });
  } else clearButton.style.display = "none";
});
searchButton.addEventListener("click", async () => {
});

function displayCards(articles) {
  container.innerHTML = "";
  articles.forEach((article) => {
    const div = document.createElement("div");
    const truncatedTitle =
      article.title.length > 30
        ? article.title.slice(0, 30) + "..."
        : article.title;
    const truncatedDescription =
      article.description.length > 150
        ? article.description.slice(0, 150) + "..."
        : article.description;
    div.classList.add("news-card");
    div.innerHTML = `
    <div class="news-card-link">
        <img src="${article.urlToImage}" alt="loading..." />
        <div class="overly">
            <button id="link-btn">View Details</button>
        </div>
    </div>
    <div class="news-card-text">
        <h2>${truncatedTitle}</h2>
        <p>
        ${truncatedDescription}
        </p>
    </div>`;
    container.appendChild(div);
    div.addEventListener("click", () => {
      window.open(article.url, "_blank");
    });
  });
}
async function fetchNews(query="a") {
  try {
    loader.classList.remove("hide");
    const apiUrl = `https://newsapi.org/v2/everything?q=${query}&pageSize=10&apikey=${apikey}`;
    const response = await fetch(apiUrl);
    const data = await response.json();
    return data.articles;
  } catch (error) {
    console.log("Here is the Error:" + error);
  } finally {
    loader.classList.add("hide");
  }
}

document.addEventListener("DOMContentLoaded", loadDOMContent);
