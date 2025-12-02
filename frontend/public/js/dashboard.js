const ctx = document.getElementById('ordersChart');

if (ctx) {
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [{
        label: 'Orders',
        data: [3, 5, 2, 8, 4, 6, 7]
      }]
    }
  });
}
