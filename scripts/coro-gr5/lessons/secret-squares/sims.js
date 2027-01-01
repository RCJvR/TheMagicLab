const { fig, W } = CK;
CK.coder('b2', { mode: 'grid' });
fig({ grid: () => CK.cipherPic({ mode: 'grid' }) });
CK.cipher('b1', {mode: 'grid', rounds: [['HELLO', 'enc'], ['ROBOT', 'dec'], [W('LUNCH', 'PRET'), 'enc'], [W('WELL DONE', 'MOOI SO'), 'dec']]}, T);
CK.quiz('b3', T.o3, T);
