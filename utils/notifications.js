async function sendNotification(title, message) {
  const topic = process.env.NTFY_TOPIC;

  if (!topic) return;

  try {
    const response = await fetch(
      `https://ntfy.sh/${encodeURIComponent(topic)}`,
      {
        method: 'POST',
        headers: {
          'Title': title,
          'Priority': 'high',
          'Tags': 'bell'
        },
        body: message
      }
    );

    if (!response.ok) {
      console.error('ntfy notification failed:', response.status);
    }
  } catch (error) {
    console.error('ntfy notification error:', error.message);
  }
}

module.exports = { sendNotification };