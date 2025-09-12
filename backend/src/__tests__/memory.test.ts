import { MemoryVectorStore } from '../rag/memory';

describe('MemoryVectorStore', () => {
  let store: MemoryVectorStore;

  beforeEach(() => {
    store = new MemoryVectorStore();
  });

  it('should add and search vectors', () => {
    store.add('1', [1, 0], { text: 'hello' });
    store.add('2', [0, 1], { text: 'world' });

    const results = store.search([1, 0], 1);
    expect(results[0].id).toBe('1');
  });
});
