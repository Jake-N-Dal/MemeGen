let currentImage = "";

async function searchImage() {
    const query = document.getElementById('search').value.trim();
    if (!query) {
        alert("Please enter a search term!");
        return;
    }

    try {
        const accessKey = "XKdmVVycGkSdfxsqoqycHZnr_oNhhDkIYzxTUXVaPyE";
        const res = await fetch(`https://api.unsplash.com/search/photos?query=${query}&per_page=12&client_id=${accessKey}`);
        if (!res.ok) throw new Error("Image API error");

        const data = await res.json();
        const images = data.results;
        if (!images || images.length === 0) {
            document.getElementById('image-container').innerHTML = "<p>No images found!</p>";
            return;
        }

        const container = document.getElementById('image-container');
        container.innerHTML = "";
        images.forEach((img, index) => {
            const imageElem = document.createElement('img');
            imageElem.src = img.urls.small;
            imageElem.alt = img.alt_description || `Search image ${index + 1}`;
            if (index === 0) {
                currentImage = img.urls.small;
                imageElem.classList.add("selected");
            }
            container.appendChild(imageElem);
        });

    } catch (err) {
        console.error(err);
        alert("Error fetching image. Try again!");
    }
}

document.getElementById('image-container').addEventListener('click', function(e) {
    if (e.target.tagName === 'IMG') {
        document.querySelectorAll('#image-container img').forEach(img => img.classList.remove('selected'));
        e.target.classList.add('selected');
        currentImage = e.target.src;
    }
});

function generateMeme() {
    if (!currentImage) {
        alert("Please select an image first!");
        return;
    }

    const topText = document.getElementById('topText').value;
    const bottomText = document.getElementById('bottomText').value;

    const memeContainer = document.getElementById('meme-container');
    memeContainer.innerHTML = "";

    const img = document.createElement('img');
    img.src = currentImage;
    img.onload = () => {
        const memeDiv = document.createElement('div');
        memeDiv.classList.add('meme');

        const topDiv = document.createElement('div');
        topDiv.classList.add('top-text');
        topDiv.style.fontSize = `${Math.max(16, img.width / 13)}px`;
        topDiv.textContent = topText;

        const bottomDiv = document.createElement('div');
        bottomDiv.classList.add('bottom-text');
        bottomDiv.style.fontSize = `${Math.max(16, img.width / 13)}px`;
        bottomDiv.textContent = bottomText;

        memeDiv.appendChild(img);
        memeDiv.appendChild(topDiv);
        memeDiv.appendChild(bottomDiv);
        memeContainer.appendChild(memeDiv);
    };
}