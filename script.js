let teams = [
  {id:1, name:"تیم آلفا", played:0, wins:0, draws:0, losses:0, gf:0, ga:0, pts:0 },
  {id:2, name:"تیم بتا", played:0, wins:0, draws:0, losses:0, gf:0, ga:0, pts:0 },
  {id:3, name:"تیم گاما", played:0, wins:0, draws:0, losses:0, gf:0, ga:0, pts:0 },
  {id:4, name:"تیم دلتا", played:0, wins:0, draws:0, losses:0, gf:0, ga:0, pts:0 }
];

let matches = [];

function resetSample(){
  teams = teams.map(t => ({...t, played:0, wins:0, draws:0, losses:0, gf:0, ga:0, pts:0}));
  matches = [];
  renderTeams();
  renderForm();
  renderMatches();
}

function sortTeams(arr){
  return arr.slice().sort((a,b)=>{
    if(b.pts !== a.pts) return b.pts - a.pts;
    const gdA = a.gf - a.ga, gdB = b.gf - b.ga;
    if(gdB !== gdA) return gdB - gdA;
    if(b.gf !== a.gf) return b.gf - a.gf;
    return a.name.localeCompare(b.name,'fa');
  });
}

function renderTeams(){
  const container = document.getElementById('tableContainer');
  const sorted = sortTeams(teams);
  let html = `
    <table>
      <thead>
        <tr>
          <th>ردیف</th>
          <th>تیم</th>
          <th>بازی</th>
          <th>برد</th>
          <th>مساوی</th>
          <th>باخت</th>
          <th>گل زده</th>
          <th>گل خورده</th>
          <th>تفاضل</th>
          <th>امتیاز</th>
        </tr>
      </thead><tbody>`;
  sorted.forEach((t,i)=>{
    html += `<tr class="team-row">
      <td>${i+1}</td>
      <td style="text-align:right;"><span class="badge">${t.name}</span></td>
      <td>${t.played}</td>
      <td>${t.wins}</td>
      <td>${t.draws}</td>
      <td>${t.losses}</td>
      <td>${t.gf}</td>
      <td>${t.ga}</td>
      <td>${t.gf - t.ga}</td>
      <td>${t.pts}</td>
    </tr>`;
  });
  html += `</tbody></table>`;
  container.innerHTML = html;
}

function renderForm(){
  const home = document.getElementById('homeSelect');
  const away = document.getElementById('awaySelect');
  home.innerHTML = away.innerHTML = '';
  teams.forEach(t=>{
    const opt1 = document.createElement('option');
    opt1.value = t.id; opt1.textContent = t.name;
    const opt2 = opt1.cloneNode(true);
    home.appendChild(opt1); away.appendChild(opt2);
  });
}

function renderMatches(){
  const list = document.getElementById('matchesList');
  list.innerHTML = '';
  matches.slice().reverse().forEach(m=>{
    const li = document.createElement('li');
    li.textContent = `${m.date} — ${m.homeName} ${m.homeGoals} : ${m.awayGoals} ${m.awayName}`;
    list.appendChild(li);
  });
}

function findTeam(id){ return teams.find(t=>t.id==id); }

function addResultToTable(homeId, awayId, hg, ag){
  const home = findTeam(homeId);
  const away = findTeam(awayId);
  if(!home || !away || homeId==awayId) return false;

  home.played++; away.played++;
  home.gf += hg; home.ga += ag;
  away.gf += ag; away.ga += hg;

  if(hg>ag){ home.wins++; away.losses++; home.pts += 3; }
  else if(hg<ag){ away.wins++; home.losses++; away.pts += 3; }
  else { home.draws++; away.draws++; home.pts++; away.pts++; }
  return true;
}

document.getElementById('addResult').addEventListener('click', ()=>{
  const homeId = parseInt(document.getElementById('homeSelect').value,10);
  const awayId = parseInt(document.getElementById('awaySelect').value,10);
  const hg = parseInt(document.getElementById('homeGoals').value,10);
  const ag = parseInt(document.getElementById('awayGoals').value,10);
  if(isNaN(hg) || isNaN(ag) || hg<0 || ag<0){ alert('مقدار گل صحیح نیست'); return; }
  if(homeId === awayId){ alert('تیم میزبان و میهمان نمی‌توانند یکسان باشند'); return; }

  const home = findTeam(homeId), away = findTeam(awayId);
  const date = new Date().toLocaleString('fa-IR');
  matches.push({date, homeId, awayId, homeName:home.name, awayName:away.name, homeGoals:hg, awayGoals:ag});
  addResultToTable(homeId, awayId, hg, ag);
  renderTeams(); renderMatches();
});

document.getElementById('resetBtn').addEventListener('click', ()=>{ resetSample(); });

renderTeams(); renderForm(); renderMatches();