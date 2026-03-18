global.fetch = require('node-fetch');
document.body.innerHTML = `
    <input id="search">
    <div id="image-container"></div>
    <input id="topText">
    <input id="bottomText">
    <div id="meme-container"></div>
`;

const { searchImage, generateMeme } = require('./script');

test('searchImage alerts on empty query', async () => {
    window.alert = jest.fn();
    document.getElementById('search').value = '';
    await searchImage();
    expect(window.alert).toHaveBeenCalledWith("Please enter a search term!");
});

test('generateMeme alerts if no image selected', () => {
    window.alert = jest.fn();
    generateMeme();
    expect(window.alert).toHaveBeenCalledWith("Please select an image first!");
});