const moves = ['rock', 'paper', 'scissors'];

const icons = {
    rock: '✊',
    paper: '✋',
    scissors: '✌️'
};

const beats = {
    rock: 'scissors',
    scissors: 'paper',
    paper: 'rock'
};

const winMsgs = {
    'rock-scissors': '✊ ROCK SMASHES SCISSORS!',
    'scissors-paper': '✌️ SCISSORS SLICES PAPER!',
    'paper-rock': '✋ PAPER BURIES ROCK!'
};

const loseMsgs = {
    'rock-paper': '✋ PAPER COVERS ROCK... DEFEATED',
    'scissors-rock': '✊ ROCK CRUSHES SCISSORS... OUCH',
    'paper-scissors': '✌️ SCISSORS SHREDS PAPER... GG'
};

let chosen = null;
let pScore = 0;
let cScore = 0;
let round = 1;
let busy = false;
let combo = 0;
let hpYou = 100;
let hpCpu = 100;

function fmt(n) {
    return String(n).padStart(2, '0');
}

function pick(m) {
    if (busy) return;
    chosen = m;
    moves.forEach(x => {
        document.getElementById('btn-' + x).classList.toggle('selected', x === m);
    });
    document.getElementById('play-btn').disabled = false;
}

function play() {
    if (!chosen || busy) return;
    busy = true;

    document.getElementById('play-btn').disabled = true;
    moves.forEach(x => document.getElementById('btn-' + x).classList.add('disabled'));

    const cpu = moves[Math.floor(Math.random() * 3)];
    const p = chosen;

    document.getElementById('fig-you').textContent = icons[p];
    document.getElementById('fig-cpu').textContent = icons[cpu];
    document.getElementById('fig-you').classList.add('flash');
    document.getElementById('fig-cpu').classList.add('flash');
    setTimeout(() => {
        document.getElementById('fig-you').classList.remove('flash');
        document.getElementById('fig-cpu').classList.remove('flash');
    }, 400);

    
    const rl = document.getElementById('result-line');
    rl.className = 'result-line';
    rl.classList.add('glitch');
    setTimeout(() => rl.classList.remove('glitch'), 300);

    
    if (p === cpu) {
        rl.className = 'result-line result-draw';
        rl.textContent = '· DRAW · NO DAMAGE ·';
        combo = 0;
        document.getElementById('combo-row').textContent = '';
    } else if (beats[p] === cpu) {
        pScore++;
        combo++;
        hpCpu = Math.max(0, hpCpu - 20);
        rl.className = 'result-line result-win';
        rl.textContent = winMsgs[p + '-' + cpu];
        document.getElementById('combo-row').textContent = combo > 1 ? combo + '× COMBO!!' : '';
    } else {
        cScore++;
        combo = 0;
        hpYou = Math.max(0, hpYou - 20);
        rl.className = 'result-line result-lose';
        rl.textContent = loseMsgs[p + '-' + cpu];
        document.getElementById('combo-row').textContent = '';
    }

    
    document.getElementById('p-score').textContent = fmt(pScore);
    document.getElementById('c-score').textContent = fmt(cScore);
    document.getElementById('hp-you').style.width = hpYou + '%';
    document.getElementById('hp-cpu').style.width = hpCpu + '%';

    
    setTimeout(() => {
        round++;
        chosen = null;
        busy = false;

        document.getElementById('round-num').textContent = fmt(round);
        document.getElementById('play-btn').disabled = true;
        document.getElementById('fig-you').textContent = '❓';
        document.getElementById('fig-cpu').textContent = '❓';

        moves.forEach(x => {
            document.getElementById('btn-' + x).classList.remove('selected', 'disabled');
        });

        if (hpYou <= 0 || hpCpu <= 0) {
            hpYou = 100;
            hpCpu = 100;
            document.getElementById('hp-you').style.width = '100%';
            document.getElementById('hp-cpu').style.width = '100%';
            rl.className = 'result-line result-idle';
            rl.textContent = '· NEW GAME · FIGHT! ·';
        } else {
            rl.className = 'result-line result-idle';
            rl.textContent = '· CHOOSE YOUR WEAPON ·';
        }
    }, 1800);
}