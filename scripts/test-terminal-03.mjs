import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { test } from 'node:test';

const html = readFileSync(new URL('../public/terminal-03/index.html', import.meta.url), 'utf8');
const script = id => html.match(new RegExp('<script id="' + id + '">([\\s\\S]*?)</script>'))[1];
const core = script('terminal-core');
const G = vm.runInNewContext(core + '\nTerminal03');
const opening = ['X','','','','','','','',''];

test('the terminal cannot lose under normal play, across every legal player move', () => {
  let paths = 0;
  function visit(board) {
    if (G.finish(board)) {
      assert.notEqual(G.finish(board).result, 'X');
      paths++;
      return;
    }
    board.forEach((mark, i) => {
      if (mark) return;
      const next = board.slice();
      next[i] = 'X';
      assert.notEqual(G.finish(next)?.result, 'X');
      if (!G.finish(next)) next[G.choice(next, false).index] = 'O';
      visit(next);
    });
  }
  visit(Array.from(G.empty()));
  assert(paths > 100);
});

test('first opening waits 30–40 completed rounds; consumes just one opening then waits', () => {
  assert.equal(G.newSession(() => 0).nextOpening, 30);
  assert.equal(G.newSession(() => .999999).nextOpening, 40);
  for (const at of [30, 40]) {
    const s = { ...G.newSession(), board: opening, completed: at - 1, nextOpening: at };
    assert.equal(G.computerTurn(s, () => 0).board[4], 'O');
    const weak = G.computerTurn({ ...s, completed: at }, () => 0);
    assert.notEqual(weak.board[4], 'O');
    assert.equal(weak.nextOpening, at + 36);
    assert.equal(G.computerTurn({ ...weak, board: opening, completed: at + 35 }, () => 0).board[4], 'O');
    assert.notEqual(G.computerTurn({ ...weak, board: opening, completed: at + 36 }, () => 0).board[4], 'O');
  }
});

function page(initial) {
  const storage = new Map(initial);
  const make = () => ({
    handlers: {}, dataset: {}, attributes: {}, children: [],
    addEventListener(type, fn) { this.handlers[type] = fn; },
    append(child) { this.children.push(child); },
    setAttribute(k, v) { this.attributes[k] = v; },
    focus() { this.focused = true; },
    click() { this.handlers.click?.(); },
  });
  const elements = Object.fromEntries(['line','again','yes','no','board','signal','exit'].map(id => [id, make()]));
  const timers = [];
  const document = { getElementById: id => elements[id], createElement: make };
  const localStorage = { getItem: k => storage.get(k) ?? null, setItem: (k, v) => storage.set(k, v) };
  vm.runInNewContext(core + '\n' + script('terminal-ui'), {
    document, localStorage, location: { protocol: 'file:' }, setTimeout: fn => timers.push(fn),
  });
  return { elements, storage, timers, state: () => JSON.parse([...storage.values()][0]) };
}

test('the standalone UI preserves a pending move on reload and ignores double input', () => {
  const initial = page();
  assert.equal(initial.elements.exit.hidden, true);
  assert.equal(initial.elements.board.children.length, 9);
  initial.elements.board.children[0].click();
  initial.elements.board.children[8].click();
  assert.equal(initial.state().board[0], 'X');
  assert.equal(initial.state().board[8], '');
  const reloaded = page(initial.storage);
  assert.equal(reloaded.timers.length, 1);
  reloaded.timers.shift()();
  assert.equal(reloaded.state().board[4], 'O');
  assert.equal(reloaded.state().completed, 0);
});

test('a draw advances the count one time and the WarGames answer just starts a board', () => {
  const setup = { board: ['X','O','X','X','O','O','O','X',''], completed: 8, nextOpening: 30, prompt: false };
  const initial = page([['toolglass.terminal03.v1', JSON.stringify(setup)]]);
  initial.elements.board.children[8].click();
  const settled = page(initial.storage);
  assert.equal(settled.state().completed, 9);
  assert.match(settled.elements.line.textContent, /thermonuclear war/);
  assert.equal(settled.elements.yes.hidden, false);
  settled.elements.yes.click();
  assert.equal(settled.state().completed, 9);
  assert(settled.state().board.every(mark => mark === ''));
  assert.match(settled.elements.line.textContent, /Only noughts and crosses/);
});
