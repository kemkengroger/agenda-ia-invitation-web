const statusMessage = document.getElementById('status');
const eventSection = document.getElementById('event');

function formatDate(value) {
  return new Intl.DateTimeFormat('fr-FR', {
    dateStyle: 'full',
    timeStyle: 'short'
  }).format(new Date(value));
}

async function loadInvitation() {
  const token = new URLSearchParams(window.location.search).get('token');
  if (!token) {
    statusMessage.textContent = 'Ce lien ne contient pas de jeton d’invitation.';
    return;
  }

  try {
    const response = await fetch(
      `${window.AGENDA_API_BASE}/invitations/${encodeURIComponent(token)}`
    );
    const invitation = await response.json();
    if (!response.ok) {
      statusMessage.textContent = invitation.message || 'Cette invitation est introuvable ou expirée.';
      return;
    }

    document.getElementById('title').textContent = invitation.titre;
    document.getElementById('start').textContent = formatDate(invitation.dateDebut);
    document.getElementById('end').textContent = formatDate(invitation.dateFin);
    document.getElementById('organizer').textContent = invitation.organisateur;
    if (invitation.lieu) {
      document.getElementById('location').textContent = invitation.lieu;
      document.getElementById('location-row').hidden = false;
    }
    document.getElementById('open-app').href =
      `agendaiamobile://invitation/${encodeURIComponent(token)}`;
    statusMessage.hidden = true;
    eventSection.hidden = false;
  } catch {
    statusMessage.textContent = 'Impossible de charger l’invitation. Vérifiez votre connexion et réessayez.';
  }
}

loadInvitation();
