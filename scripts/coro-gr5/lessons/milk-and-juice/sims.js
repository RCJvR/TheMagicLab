const PICS = Array(4).fill(CK.sums([['apple', 'apple', 'apple'], ['apple', 'carrot', 'carrot'], ['apple', 'carrot', 'cheese']], [12, 14, 11], [12, 14, '?'], T.sumA));
CK.steps('b1', T.o1, T);
CK.quiz('b2', T.o2, T);
CK.quiz('b3', T.o3, T, PICS);
CK.fig({ f1: () => CK.cards(T.f1.list, T.f1.aria) });
