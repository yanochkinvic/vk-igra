const board = document.getElementById('board');
const title = document.getElementById('title');
const dialog = document.getElementById('question-dialog');
const meta = document.getElementById('question-meta');
const questionText = document.getElementById('question-text');
const answer = document.getElementById('answer');
const answerText = document.getElementById('answer-text');
const action = document.getElementById('question-action');
let currentQuestion;

board.style.setProperty('--values', quiz.values.length);

for (const category of quiz.categories) {
  const row = document.createElement('section');
  row.className = 'category';
  const heading = document.createElement('h2');
  heading.id = 'category-' + category.id;
  heading.textContent = category.title;
  row.setAttribute('aria-labelledby', heading.id);
  row.append(heading);

  category.questions.forEach(([question, solution], index) => {
    const value = quiz.values[index];
    const label = category.title + ', ' + value;
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'tile';
    tile.textContent = value;
    tile.setAttribute('aria-label', label);
    tile.addEventListener('click', () => {
      currentQuestion = { solution, label, tile };
      meta.textContent = category.title + ' · ' + value;
      questionText.textContent = question;
      answerText.textContent = '';
      answer.hidden = true;
      action.textContent = 'Показать ответ';
      dialog.showModal();
      action.focus();
    });
    row.append(tile);
  });

  board.append(row);
}

action.addEventListener('click', () => {
  if (!answer.hidden) {
    dialog.close();
    return;
  }

  answerText.textContent = currentQuestion.solution;
  answer.hidden = false;
  action.textContent = 'К полю';
});

document.getElementById('close-question').addEventListener('click', () => dialog.close());

dialog.addEventListener('close', () => {
  if (answer.hidden) return;

  const { label, tile } = currentQuestion;
  tile.textContent = '✓';
  tile.setAttribute('aria-label', label + ', сыграно');
  tile.disabled = true;
  const nextTile = tile.parentElement.querySelector('.tile:enabled') ?? board.querySelector('.tile:enabled');
  if (nextTile) nextTile.focus();
  else title.focus();
});
