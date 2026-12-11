const statusMessage = document.getElementById('status');
const eventSection = document.getElementById('event');
const retryButton = document.getElementById('retry');

function formatDate(value) {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return 'Horaire indisponible';
  const dateText = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'full' }).format(date);
  let timeText;
  try {
    timeText = new Intl.DateTimeFormat('fr-FR', {
      hour: '2-digit',
      minute: '2-digit',
      timeZoneName: 'short'
    }).format(date);
  } catch {
    timeText = new Intl.DateTimeFormat('fr-FR', { timeStyle: 'short' }).format(date);
  }
  return `${dateText}, ${timeText}`;
}

async function readPayload(response) {
  const text = await response.text();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function showStatus(message, isError) {
  statusMessage.hidden = false;
  statusMessage.textContent = message;
  statusMessage.classList.toggle('error', isError);
  retryButton.hidden = !isError;
  eventSection.hidden = true;
}

async function loadInvitation() {
  retryButton.hidden = true;
  statusMessage.classList.remove('error');
  statusMessage.hidden = false;
  statusMessage.textContent = 'Chargement de l’invitation…';
  eventSection.hidden = true;
  document.getElementById('location-row').hidden = true;

  const token = new URLSearchParams(window.location.search).get('token');
  if (!token) {
    showStatus('Ce lien ne contient pas de jeton d’invitation.', true);
    return;
  }

  try {
    const response = await fetch(
      `${window.AGENDA_API_BASE}/invitations/${encodeURIComponent(token)}`
    );
    const invitation = await readPayload(response);
    if (!invitation) {
      showStatus('La réponse du serveur est illisible.', true);
      return;
    }
    if (!response.ok) {
      showStatus(invitation.message || 'Cette invitation est introuvable ou expirée.', true);
      return;
    }
    if (!invitation.titre || !invitation.dateDebut || !invitation.dateFin || !invitation.organisateur) {
      showStatus('Cette invitation est incomplète.', true);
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
    showStatus('Impossible de charger l’invitation. Vérifiez votre connexion et réessayez.', true);
  }
}

retryButton.addEventListener('click', () => {
  void loadInvitation();
});

void loadInvitation();
