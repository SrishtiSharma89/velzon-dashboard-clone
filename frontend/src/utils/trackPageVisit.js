const trackPageVisit = async () => {

  // Detect device type
  const width = window.innerWidth;

  let deviceType = 'Desktop';

  if (width <= 768) {
    deviceType = 'Mobile';
  } else if (width <= 1024) {
    deviceType = 'Tablet';
  }

  // Get current page and referrer
  const page = window.location.pathname;
  const referrer = document.referrer;

  try {
    const response = await fetch(
      'http://127.0.0.1:8000/api/dashboard/page-visits/',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          page,
          referrer,
          device_type: deviceType,
          country: 'Unknown',
        }),
      }
    );

    if (!response.ok) {
      throw new Error('Failed to record page visit');
    }

    const data = await response.json();

    console.log('Page visit recorded:', data);

  } catch (error) {
    console.error('Page tracking error:', error);
  }
};

export default trackPageVisit;