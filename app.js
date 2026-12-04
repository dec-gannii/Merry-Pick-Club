const app=document.querySelector('#app'), red='#a52e38',green='#174d39',cream='#f8eed3';
const svg=(body,box='0 0 320 180')=>'<svg aria-hidden="true" viewBox="'+box+'" xmlns="http://www.w3.org/2000/svg">'+body+'</svg>';
const star=(x,y,r,color)=>`<path transform="translate(${x} ${y}) scale(${r/10})" fill="${color}" d="M0-12Q1-2 10 0Q2 1 0 12Q-1 2-10 0Q-2-1 0-12Z"/>`;
const bow=`<g fill="${red}" stroke="#702f34" stroke-width="2"><path d="M150 57Q117 15 91 29Q74 56 92 72Q112 84 150 60Q122 62 99 63Q100 40 150 57ZM155 56Q182 16 207 27Q221 50 213 67Q196 84 153 60Q186 59 202 62Q196 42 155 56Z"/><path d="M147 61Q128 98 104 108L120 108L118 121Q147 103 154 66Q158 97 183 105L177 90L194 95Q169 72 158 58Z"/><ellipse cx="152" cy="59" rx="10" ry="8"/></g>`;
const ornament=svg(`<g fill="none" stroke="${green}" stroke-width="2"><path d="M149 58Q132 91 103 126M156 60Q181 88 203 119"/></g><g transform="rotate(12 104 160)"><path fill="${green}" d="M95 124h18v12H95z"/><circle cx="104" cy="169" r="40" fill="${red}"/><path d="M80 138Q61 169 83 199M93 132Q74 171 95 207M111 130Q130 173 111 208M126 137Q147 169 127 200" fill="none" stroke="${cream}" stroke-width="4"/></g><g transform="rotate(-13 203 154)"><path fill="${green}" d="M195 115h16v12h-16z"/><circle cx="204" cy="159" r="37" fill="${green}"/><path d="M170 147l11 8 12-7 12 8 12-8 12 8 9-6m-69 9 11 8 13-8 12 8 12-8 12 8 12-8" stroke="${cream}" stroke-width="3" fill="none"/></g>${bow}${star(51,101,8,red)}${star(250,103,12,red)}${star(165,194,7,green)}`, '30 12 246 210').replace('<svg ','<svg class="orn" ');
const type=(x,y,t,size,color=green)=>`<text x="${x}" y="${y}" fill="${color}" font-family="Georgia,serif" font-size="${size}" font-weight="bold" font-style="italic" text-anchor="middle">${t}</text>`;
const heart='M0 8C-32-18-45 9-26 29L0 52L26 29C46 9 32-18 0 8Z';
const balanceArt=svg(`<g transform="rotate(-12 115 90)"><rect x="60" y="39" width="110" height="103" rx="3" fill="${cream}"/><rect x="65" y="44" width="100" height="93" fill="none" stroke="${red}" stroke-dasharray="3 3"/><path transform="translate(113 60) scale(.85)" d="${heart}" fill="${red}"/>${type(115,126,'A',21,red)}</g><g transform="rotate(12 207 90)"><rect x="155" y="33" width="106" height="110" rx="3" fill="${green}" stroke="${cream}" stroke-width="4"/><path transform="translate(208 54) scale(.85)" d="${heart}" fill="${cream}"/>${type(208,126,'B',21,cream)}</g>${star(47,58,11,cream)}${star(278,110,14,cream)}${star(134,153,7,cream)}`);
const drawArt=svg(`<g transform="rotate(-14 135 90)"><rect x="82" y="32" width="85" height="119" rx="6" fill="${cream}"/><rect x="88" y="38" width="73" height="107" fill="${red}"/>${type(124,96,'127',23,cream)}</g><g transform="rotate(13 184 90)"><path fill="${cream}" d="M134 20l6 3 6-3 6 3 6-3 6 3 6-3 6 3 6-3 6 3 6-3 6 3 6-3 6 3 6-3 6 3 6-3 6 3v135l-6-3-6 3-6-3-6 3-6-3-6 3-6-3-6 3-6-3-6 3-6-3-6 3-6-3-6 3-6-3-6 3-6-3z"/><path d="M140 32h92m-92 4h92m-92 105h92m-92 4h92" stroke="${red}"/><ellipse cx="186" cy="88" rx="39" ry="43" fill="${red}"/>${type(185,83,'Pick',26,cream)}${type(185,108,'Me!',25,cream)}</g>${star(61,68,11,cream)}${star(264,104,13,cream)}${star(248,39,6,cream)}`);
const questions=[
['깻잎 논쟁, 더 신경 쓰이는 순간은?','내 최애가 친구의 깻잎을 떼어 준다','친구가 내 최애의 깻잎을 떼어 준다'],
['평생 한 자리에서만 콘서트를 본다면?','최애 얼굴은 잘 보이지만 무대 전체가 안 보이는 1열','무대 연출은 완벽하지만 최애는 전광판으로 보는 맨 뒷열'],
['타임머신으로 딱 하루 갈 수 있다면?','아무도 모르는 데뷔 첫 무대에서 혼자 크게 응원하기','10주년 콘서트에서 모두와 데뷔곡 떼창하기'],
['무인도에 최애와 둘만 남았다면?','요리를 잘하지만 하루 종일 말이 없는 최애','요리는 다 태우지만 밤새 대화가 통하는 최애'],
['내 평생 단 한 곡만 들을 수 있다면?','최애의 미공개 자작곡을 나 혼자 듣기','전 국민이 아는 최애의 히트곡을 매번 함께 떼창하기'],
['상대의 마음을 읽는 초능력이 생긴다면?','팬사인회에서 내가 최애의 속마음을 10초 듣기','팬사인회에서 최애가 내 속마음을 10초 듣기'],
['다섯 살 최애 vs 최애 다섯 명, 하루를 보낸다면?','다섯 살 최애 한 명과 크리스마스 쿠키 굽기','지금의 최애 다섯 명과 마니또 선물 교환하기'],
['크리스마스에 딱 하나만 받을 수 있다면?','내 이름을 부르는 5초짜리 모닝콜','이름은 없지만 나를 위해 부른 3분짜리 캐럴'],
['평생 한 가지 콘셉트로만 활동한다면?','첫사랑 기억을 조작하는 청량 남돌','검은 수트로 무대를 장악하는 강렬한 남돌'],
['기억 하나를 고를 수 있다면?','나는 기억 못 하지만 최애가 평생 기억하는 팬싸','최애는 기억 못 하지만 내가 평생 기억하는 팬싸'],
['최애와 몸이 바뀐다면 어느 날?','연습할 시간 없이 연말 무대에 서는 날','대본 없이 두 시간 단독 라이브를 켜는 날'],
['딱 한 번만 성공하는 티켓팅이라면?','네 명이 다 가지만 각자 떨어져 앉는 콘서트','나만 가지만 최애 바로 앞에서 보는 콘서트']];
const members=['쟈니','태용','유타','도영','재현','정우','해찬'];
const players = ['가은','문경','민지','민서'];
const cardColors = ['#842536','#AB4651','#194C39','#38654D','#E8B8B6','#BBCDA8','#F1DAA4'];
let draw;
const bingoArtists = ['NCT 127','NCT DREAM','태연','인피니트','2NE1','도영','에스파','레드벨벳','블랙핑크'];
const bingoArt = svg(`<g transform="rotate(-8 155 90)"><rect x="94" y="18" width="121" height="145" rx="5" fill="${cream}"/>${type(155,49,'Bingo!',26,red)}<path d="M105 57h100v100H105z M125 57v100m20-100v100m20-100v100m20-100v100M105 77h100m-100 20h100m-100 20h100m-100 20h100" stroke="${green}" fill="none"/>${[0,1,2,3,4].map(i=>star(115+i*20,67+i*20,7,red)).join('')}</g>${star(63,74,12,cream)}${star(250,110,16,cream)}`);
function home() {
  app.innerHTML = `<section class="hero"><h1>Merry <span>Pick Club</span></h1>${ornament}</section>
    <div class="games">${ticket('balance','This or That',balanceArt)}${ticket('draw','Lucky Card Pack',drawArt)}${ticket('bingo','B-side Track BINGO',bingoArt)}</div>`;
}
function ticket(id,title,art) {
  return `<button class="ticket" onclick="start('${id}')"><div class="art ${id==='draw'?'green':''}">${art}</div><div class="ticketbody"><span class="go" aria-hidden="true">▶</span><h2>${title}</h2></div></button>`;
}
function panel(title,body) {
  app.innerHTML = `<section class="panel"><button class="back" onclick="home()">게임 선택으로</button><h1 tabindex="-1">${title}</h1>${body}</section>`;
  app.querySelector('h1').focus({preventScroll:true});
  window.scrollTo(0,0);
}
const button=(label,fn,alt=false)=>`<button class="btn ${alt?'alt':''}" onclick="${fn}">${label}</button>`;
function start(game) {
  if(game==='bingo') { newBingo(); return; }
  if(game==='balance') { showTopic(0); return; }
  draw={player:1,results:[],picks:[],target:0};
  packShop();
}
function showTopic(index) {
  const [topic,a,b] = questions[index];
  const last = index===questions.length-1;
  panel('This or That',`<p class="progress">${index+1} / ${questions.length}</p><h2>${topic}</h2>
    <div class="choice"><b>A</b>${a}</div><div class="choice"><b>B</b>${b}</div>
    <div class="controls">${index ? button('이전 주제','showTopic('+(index-1)+')',true) : ''}
    ${last ? button('게임 마치기','home()') : button('다음 주제','showTopic('+(index+1)+')')}</div>`);
}
function packShop(){draw.selected=new Set();panel('Lucky Card Pack',`<p><b>${players[draw.player-1]} 차례</b></p>` + `<label>내 최애 <select id="target">${members.map((m,i)=>`<option value="${i}">${m}</option>`).join('')}</select></label><p>트리 아래 놓인 7팩 중 1~3팩을 골라 주세요. 한 팩에 한 장, 같은 멤버가 또 나올 수 있어요.</p><div class="packgrid">${members.map((_,i)=>`<button class="pack" aria-pressed="false" onclick="pick(this,${i})">✷<br>PACK 0${i+1}</button>`).join('')}</div><p id="count" aria-live="polite">0 / 3팩 선택</p><button id="open" class="btn" onclick="openPacks()" disabled>선택한 팩 열기</button>`)}
function pick(el,i){let s=draw.selected;if(s.has(i))s.delete(i);else if(s.size<3)s.add(i);el.setAttribute('aria-pressed',s.has(i));document.querySelector('#count').textContent=s.size+' / 3팩 선택';document.querySelector('#open').disabled=!s.size}
function openPacks(){draw.target=Number(document.querySelector('#target').value);draw.picks=[...draw.selected].map(p=>({p,m:Math.floor(Math.random()*7)}));draw.index=0;card(false)}
function card(show){const {p,m}=draw.picks[draw.index];const hit=m===draw.target;panel(show?(hit?'최애가 나왔다!':members[m]+' 등장!'):'카드를 눌러 뒤집어 주세요',`<div class="center"><p>${draw.index+1} / ${draw.picks.length}팩</p>${show?`<div class="face reveal" style="--card:${cardColors[m]};--card-ink:${m<4?cream:green}"><small>NCT 127</small><strong>${members[m]}</strong></div>${button(draw.index+1<draw.picks.length?'다음 팩 뜯기':'내 결과 보기','advancePack()')}`:`<button class="face" onclick="card(true)"><small>PACK 0${p+1}</small><em>✳</em></button>`}</div>`)}
function advancePack(){if(++draw.index<draw.picks.length){card(false);return}draw.results.push({target:draw.target,ms:draw.picks.map(x=>x.m)});if(draw.player===players.length){panel('우리 넷의 트레카 영수증',draw.results.map(receipt).join('')+button('다시 뽑기',"start('draw')")+button('게임 선택','home()',true));return}panel('내 트레카',receipt(draw.results.at(-1),draw.player-1)+button(players[draw.player]+'에게 넘기기','nextPlayer()'))}
function receipt(r,i){return `<div class="score"><b>${players[i]}</b> · 최애 ${members[r.target]} ${r.ms.filter(m=>m===r.target).length}장<br>${r.ms.map(m=>members[m]).join(' · ')}</div>`}
function nextPlayer(){draw.player++;packShop()}
home();

function newBingo(previous) {
  const pool = bingoArtists.filter(artist => artist !== previous);
  const artist = pool[Math.floor(Math.random()*pool.length)];
  panel('B-side Track BINGO', `<div class="center"><h2 class="artist">${artist}</h2>
    <aside class="bingo-notice" aria-labelledby="notice-title"><h3 id="notice-title" lang="en">Notice</h3><p>5×5 빙고 · 곡명 검색 가능</p></aside>
    <button class="btn" id="changeArtist">주제 다시 뽑기</button></div>`);
  document.querySelector('#changeArtist').onclick = () => newBingo(artist);
}
