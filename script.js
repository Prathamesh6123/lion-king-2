const videos = {
  "2022": [
    // "https://www.instagram.com/p/Cpcam4lIm7o/embed"
    "https://www.instagram.com/p/Cooo5-_Iv5R/embed"

  ],
  "2023": [
    "https://www.instagram.com/p/CqsPd7FMerK/embed"
    // Highlight link removed: cannot be embedded
  ],
  "2024": [
    "https://www.instagram.com/p/DIx0MSNynr8/embed"
    // Highlight link removed: cannot be embedded
  ],
  "2025": [
    // "https://www.instagram.com/p/DJGX4DASZ9p/embed"
    "https://www.instagram.com/p/DJGQ72PS6yJ/embed"

  ]
};



// प्रत्येक year button ला event listener लावतो
document.addEventListener("DOMContentLoaded", function () {
  const yearButtons = document.querySelectorAll(".year-btn");
  const videoContainer = document.createElement("div");
  videoContainer.id = "video-container";
  videoContainer.style.textAlign = "center";
  videoContainer.style.marginTop = "20px";
  document.body.appendChild(videoContainer);

  yearButtons.forEach(button => {
    button.addEventListener("click", function () {
      const year = this.textContent.trim();
      const videoURL = videos[year];
      if (videoURL) {
        videoContainer.innerHTML = `
          <iframe src="${videoURL}" width="400" height="480" frameborder="0" scrolling="no" allowtransparency="true"></iframe>
        `;
      }
    });
  });
});
