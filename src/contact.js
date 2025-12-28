function createContactPage() {
    const content = document.getElementById('content');
    content.innerHTML = '';

    const contactDiv = document.createElement('div');
    contactDiv.classList.add('contact-page');

    const headline = document.createElement('h1');
    headline.textContent = 'Contact Us';

    const phone = document.createElement('p');
    phone.textContent = '📞 Phone: (555) 123-4567';

    const address = document.createElement('p');
    address.textContent = '📍 Address: 123 Main Street, Food City, FC 12345';

    const hours = document.createElement('p');
    hours.textContent = '🕐 Hours: Mon-Sun, 11 AM - 10 PM';

    const email = document.createElement('p');
    email.textContent = '✉️ Email: info@tastybites.com';

    contactDiv.appendChild(headline);
    contactDiv.appendChild(phone);
    contactDiv.appendChild(address);
    contactDiv.appendChild(hours);
    contactDiv.appendChild(email);

    content.appendChild(contactDiv);
}

export default createContactPage;