document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();
    alert('Thank you for your message!');
    // ...existing code...
});

document.getElementById('feedback-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    fetch('/submit-feedback', {
        method: 'POST',
        body: formData
    })
    .then(response => response.text())
    .then(data => {
        alert(data);
    })
    .catch(error => {
        console.error('Error:', error);
    });
});

function searchDoctors() {
    const input = document.getElementById('search-bar').value.toLowerCase();
    const doctorList = document.getElementById('doctor-list');
    const doctors = doctorList.getElementsByClassName('doctor-profile');
    const recommendations = document.getElementById('recommendations');
    recommendations.innerHTML = '';

    for (let i = 0; i < doctors.length; i++) {
        const doctorName = doctors[i].getElementsByTagName('h3')[0].innerText.toLowerCase();
        if (doctorName.includes(input)) {
            doctors[i].style.display = '';
            const recommendationItem = document.createElement('li');
            recommendationItem.innerText = doctors[i].getElementsByTagName('h3')[0].innerText;
            recommendationItem.onclick = function() {
                document.getElementById('search-bar').value = doctors[i].getElementsByTagName('h3')[0].innerText;
                searchDoctors();
                recommendations.innerHTML = '';
            };
            recommendations.appendChild(recommendationItem);
        } else {
            doctors[i].style.display = 'none';
        }
    }
}

// Add JavaScript for handling patient messages
document.addEventListener('DOMContentLoaded', function() {
    const messages = document.querySelectorAll('.message');
    messages.forEach(message => {
        message.addEventListener('click', function() {
            alert(`Message from ${this.querySelector('strong').innerText}: ${this.querySelector('p:nth-child(3)').innerText}`);
        });
    });

    document.getElementById('message-form').addEventListener('submit', function(event) {
        event.preventDefault();
        const to = document.getElementById('message-to').value;
        const content = document.getElementById('message-content').value;
        alert(`Message sent to ${to}: ${content}`);
        // Here you can add code to actually send the message to the server
    });

    document.getElementById('ai-assistant-toggle').addEventListener('click', function() {
        const chat = document.getElementById('ai-assistant-chat');
        chat.style.display = chat.style.display === 'none' ? 'block' : 'none';
    });

    document.getElementById('chat-send').addEventListener('click', function() {
        const input = document.getElementById('chat-input');
        const message = input.value;
        if (message.trim() !== '') {
            addChatMessage('You', message);
            input.value = '';
            // Simulate AI response
            setTimeout(() => {
                addChatMessage('AI Assistant', 'This is a simulated response.');
            }, 1000);
        }
    });

    function addChatMessage(sender, message) {
        const chatMessages = document.getElementById('chat-messages');
        const messageElement = document.createElement('div');
        messageElement.innerHTML = `<strong>${sender}:</strong> ${message}`;
        chatMessages.appendChild(messageElement);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
});