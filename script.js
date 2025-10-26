// Data (replace with your real content or fetch from server)
const TEAMS = [
  { id:1, name:'Team Alpha', players:['Kwame','Kojo','Yaw'], img:'assets/team1.jpg' },
  { id:2, name:'Team Bravo', players:['Ama','Esi','Nana'], img:'assets/team2.jpg' },
  { id:3, name:'Team Champions', players:['Kofi','Sika','Yaa'], img:'assets/team3.jpg' }
];

const FIXTURES = [
  { id:1, match:'Alpha vs Bravo', datetime:'2025-12-21 10:00', status:'Upcoming', score:'' },
  { id:2, match:'Champions vs Legends', datetime:'2025-12-21 12:00', status:'Upcoming', score:'' },
  { id:3, match:'Winners Match', datetime:'2025-12-21 14:00', status:'Upcoming', score:'' }
];

// UI: mobile menu
const menuBtn = document.getElementById('mobile-menu-btn');
menuBtn && menuBtn.addEventListener('click', () => {
  document.querySelector('.nav').classList.toggle('open');
});

// Populate teams
function renderTeams(){
  const wrap = document.getElementById('teams-list');
  if(!wrap) return;
  wrap.innerHTML = TEAMS.map(t => `
    <div class="team-card">
      <img src="${t.img}" alt="${t.name}" />
      <div class="info">
        <strong>${t.name}</strong>
        <small>${t.players.join(', ')}</small>
      </div>
    </div>
  `).join('');
}
renderTeams();

// Populate fixtures
function renderFixtures(){
  const tbody = document.querySelector('#fixtures-table tbody');
  if(!tbody) return;
  tbody.innerHTML = FIXTURES.map((f,i) => `
    <tr>
      <td>${i+1}</td>
      <td>${f.match}</td>
      <td>${f.datetime}</td>
      <td>${f.status}</td>
      <td>${f.score || '-'}</td>
    </tr>
  `).join('');
}
renderFixtures();

// Registration form
const regForm = document.getElementById('reg-form');
if(regForm){
  regForm.addEventListener('submit', e => {
    e.preventDefault();
    const form = new FormData(regForm);
    const name = form.get('name') || form.get('Name') || '';
    const phone = form.get('phone') || '';
    const team = form.get('team') || '';
    // In production you'd send to server or payment gateway.
    alert(`Thanks ${name || 'player'} — registered!\nWe will contact you on WhatsApp: 020 515 3645 to confirm payment (₵50).`);
    regForm.reset();
  });
}

// Optional: register without paying
const payLater = document.getElementById('pay-later');
if(payLater){
  payLater.addEventListener('click', () => {
    alert('You are registered. Please complete payment on arrival or via WhatsApp: 020 515 3645.');
  });
}
