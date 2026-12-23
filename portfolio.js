// Excerpts from the planner's October 15 sample order file.
const sheets = [
    [['Turkey Kaiser',60],['Ham on Rye',50],['PB & J on WW',40],['Gluten Free PB & J',30]],
    [['Tuna Salad on White',12],['Turkey and Cheddar GF',8],['Peoples Croissant Turkey Pesto',3],['Turkey Croissant',2]],
    [['Sliced Turkey',20],['Sliced Ham',14],['Sliced Swiss',10],['Sliced Provolone',6]]
];
const buttons = document.querySelectorAll('.tabs button');
function renderSheet(i) {
    buttons.forEach((btn, index) => btn.setAttribute('aria-pressed', i === index));
    const sheet = sheets[i];
    const rows = sheet.map(([label, n]) =>
        '<tr><th scope="row">'+label+'</th><td><div style="width:'+100*n/sheet[0][1]+'%"></div></td><td>'+n+'</td></tr>').join('');
    document.querySelector('#sample').innerHTML = '<table><thead><tr><th colspan="2">Item</th><th>'+(i === 2 ? 'lb' : 'Qty')+'</th></tr></thead><tbody>'+rows+'</tbody></table>';
}
renderSheet(0);
buttons.forEach((btn,i) => btn.onclick = () => renderSheet(i));
const menu = document.querySelector('#menu');
function expand(open) {
    menu.setAttribute('aria-expanded',open);
    document.querySelector('#links').classList.toggle('open',open);
    menu.textContent = open ? 'Close' : 'Menu';
}
menu.onclick = () => expand(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', e => { if (!menu.contains(e.target)) expand(false); });
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
        expand(false);
        menu.focus();
    }
});
// Leave optional games off the critical path.
document.querySelector('#play').onclick = () => {
    if (window.openTicTacToeGame) return window.openTicTacToeGame();
    const game = document.createElement('script');
    game.src = '/tictactoe.js';
    game.onload = () => window.openTicTacToeGame();
    document.body.append(game);
};
function startDrive(e) {
    if (document.body.classList.contains('ttt-active') || e.ctrlKey || e.altKey || e.metaKey || !['KeyW','KeyA','KeyS','KeyD'].includes(e.code)) return;
    window.removeEventListener('keydown', startDrive);
    const game = document.createElement('script');
    game.src = '/cargame.js';
    game.onload = () => window.dispatchEvent(new KeyboardEvent('keydown',{key:e.key,code:e.code}));
    document.body.append(game);
}
window.addEventListener('keydown',startDrive);
