const params = new URLSearchParams(window.location.search);
const summaryContainer = document.querySelector('#submission-summary');

if (summaryContainer) {
    const firstName = params.get('firstName') || 'Rider';
    const lastName = params.get('lastName') || '';
    const email = params.get('email') || 'Not provided';
    const commune = params.get('commune') || 'Santiago';
    const experience = params.get('experience') || 'Not specified';
    const scooterModel = params.get('scooterModel') || 'None listed';
    const comments = params.get('comments') || 'No additional notes';

    summaryContainer.innerHTML = `
        <h2>Membership Registration Summary</h2>
        <p><strong>Full Name:</strong> ${firstName} ${lastName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Commune:</strong> ${commune}</p>
        <p><strong>Experience Level:</strong> ${experience}</p>
        <p><strong>Scooter Model:</strong> ${scooterModel}</p>
        <p><strong>Notes / Questions:</strong> ${comments}</p>
    `;
}
