
const titleInput = document.getElementById('title');
const dateInput = document.getElementById('date');
const categorySelect = document.getElementById('category');
const descInput = document.getElementById('desc');
const addEventBtn = document.getElementById('addEvent');
const clearAllBtn = document.getElementById('clearAll');
const sampleBtn = document.getElementById('sample');
const eventsContainer = document.getElementById('eventsContainer');
const keyOutput = document.getElementById('keyOutput');

let events = JSON.parse(localStorage.getItem('events')) || [];

addEventBtn.addEventListener('click', function () {
  const title = titleInput.value.trim();
  const date = dateInput.value;
  const category = categorySelect.value;
  const description = descInput.value.trim();

  if (!title || !date) {
    return;
  }

  const event = {
    id: Date.now(),
    title,
    date,
    category,
    description
  };

  events.push(event);
  localStorage.setItem('events', JSON.stringify(events));

  titleInput.value = '';
  dateInput.value = '';
  categorySelect.value = 'Conference';
  descInput.value = '';

  renderEvents();
});

function renderEvents() {
  eventsContainer.innerHTML = '';

  events.forEach(event => {
    const eventDiv = document.createElement('div');
    eventDiv.className = 'event';

    const eventHTML = `
      <h4>${event.title}</h4>
      <p><strong>Date:</strong> ${event.date}</p>
      <p><strong>Description:</strong> ${event.description || 'No description'}</p>
      <span>${event.category}</span>
    `;

    eventDiv.innerHTML = eventHTML;
    eventsContainer.appendChild(eventDiv);
  });
}

clearAllBtn.addEventListener('click', function () {
  events = [];
  localStorage.setItem('events', JSON.stringify(events));
  renderEvents();
});


sampleBtn.addEventListener('click', function () {
  const sampleEvents = [
    {
      id: Date.now() + 1,
      title: 'JavaScript Conference 2026',
      date: '2026-03-15',
      category: 'Conference',
      description: 'Annual JavaScript conference with industry experts'
    },
    {
      id: Date.now() + 2,
      title: 'Web Development Workshop',
      date: '2026-03-20',
      category: 'Workshop',
      description: 'Hands-on workshop for modern web development'
    },
    {
      id: Date.now() + 3,
      title: 'Tech Meetup',
      date: '2026-03-25',
      category: 'Meetup',
      description: 'Local developer meetup for networking'
    }
  ];

  events = [...events, ...sampleEvents];
  localStorage.setItem('events', JSON.stringify(events));
  renderEvents();
});

//
document.addEventListener('keypress', function (e) {
  keyOutput.textContent = `You pressed: "${e.key}" (Code: ${e.keyCode})`;
});

renderEvents();
