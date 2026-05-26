let dashboardData = [];
fetch('./data.json')
  .then(response => {
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return response.json();
  })
  .then(data => {
    dashboardData = data;
    updateDashboard('weekly');
  })
  .catch(error => {
    console.error('There was a problem fetching the data:', error);
  });
const navButtons = document.querySelectorAll('.nav-btn');
navButtons.forEach(button => {
  button.addEventListener('click', () => {
    navButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    const timeframe = button.dataset.timeframe;
    updateDashboard(timeframe);
  });
});
function updateDashboard(timeframe) {
  const previousTextLabels = {
    daily: 'Yesterday',
    weekly: 'Last Week',
    monthly: 'Last Month'
  };

  const previousLabel = previousTextLabels[timeframe];
  dashboardData.forEach(activity => {
    const formattedClass = activity.title.toLowerCase().replace(' ', '-');
    
    const card = document.querySelector(`.activity-card--${formattedClass}`);
    if (card) {
      const currentHoursElement = card.querySelector('.activity-card__current-time');
      const previousHoursElement = card.querySelector('.activity-card__previous-time');
      const currentHours = activity.timeframes[timeframe].current;
      const previousHours = activity.timeframes[timeframe].previous;
      currentHoursElement.textContent = `${currentHours}hrs`;
      previousHoursElement.textContent = `${previousLabel} - ${previousHours}hrs`;
    }
  });
}