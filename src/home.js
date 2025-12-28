function createHomePage() {
    const content = document.getElementById('content');
    content.innerHTML = ''; // Clear existing content

    // Create elements
    const homeDiv = document.createElement('div');
    homeDiv.classList.add('home-page');

    const headline = document.createElement('h1');
    headline.textContent = 'Welcome to Tasty Bites!';

    const description = document.createElement('p');
    description.textContent = 'Experience the finest dining in town. Our chefs craft each dish with passion and the freshest ingredients.';

    const image = document.createElement('img');
    image.src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600';
    image.alt = 'Restaurant interior';

    const subtext = document.createElement('p');
    subtext.textContent = 'Open daily from 11 AM to 10 PM. Come taste the difference!';

    // Append to homeDiv
    homeDiv.appendChild(headline);
    homeDiv.appendChild(image);
    homeDiv.appendChild(description);
    homeDiv.appendChild(subtext);

    // Append to content
    content.appendChild(homeDiv);
}

export default createHomePage;