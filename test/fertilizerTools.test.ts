import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { STORE_PRODUCTS, BEST_SELLER_PRODUCTS } from '../src/data/fertilizers';
import { createAgriculturalTools } from '../src/GeminiAdapter/GeminiLiveClient';

describe('Store Fertilizers Catalog & Gemini Live Fertilizer Tools', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('contains all 16 store fertilizers and 4 best sellers with unique catalogIds', () => {
    expect(STORE_PRODUCTS).toHaveLength(16);
    expect(BEST_SELLER_PRODUCTS).toHaveLength(4);

    const all = [...STORE_PRODUCTS, ...BEST_SELLER_PRODUCTS];
    const catalogIds = new Set(all.map((p) => p.catalogId));
    expect(catalogIds.size).toBe(20);

    for (const item of all) {
      expect(item.brandName.trim().length).toBeGreaterThan(0);
      expect(item.description.trim().length).toBeGreaterThan(0);
      expect(item.price).toBeGreaterThan(0);
    }
  });

  it('registers search_fertilizers tool and bridges calls to /api/live/tools/execute', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        result: {
          available: true,
          recommendedFertilizers: [{ name: 'Aqua Feed' }, { name: 'Liquid Green' }],
        },
      }),
    });
    vi.stubGlobal('fetch', mockFetch);

    const onTaskUpdate = vi.fn();
    const tools = createAgriculturalTools({
      backendUrl: 'http://localhost:3000',
      userId: 'user-123',
      sessionId: 'sess-456',
      onTaskUpdate,
    });

    const searchTool = tools.find((t) => t.name === 'search_fertilizers');
    expect(searchTool).toBeDefined();

    const result = await searchTool!.handler({
      cause: 'Nitrogen deficiency',
      symptoms: 'yellowing leaves',
    });

    expect(onTaskUpdate).toHaveBeenCalledWith('Checking available fertilizers');
    expect(mockFetch).toHaveBeenCalledWith('http://localhost:3000/api/live/tools/execute', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'search_fertilizers',
        args: {
          cause: 'Nitrogen deficiency',
          symptoms: 'yellowing leaves',
          userId: 'user-123',
          sessionId: 'sess-456',
        },
        userId: 'user-123',
        sessionId: 'sess-456',
      }),
    });
    expect(result.available).toBe(true);
    expect(result.recommendedFertilizers).toHaveLength(2);
  });

  it('throws a clear error when backend tool execution fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
      })
    );

    const tools = createAgriculturalTools({
      backendUrl: 'http://localhost:3000',
      userId: 'user-1',
      sessionId: 'sess-1',
    });

    const searchTool = tools.find((t) => t.name === 'search_fertilizers');
    await expect(searchTool!.handler({ cause: 'blight' })).rejects.toThrow(
      'Tool execution failed with status 500'
    );
  });

  it('triggers AI to research store fertilizers via search_fertilizers after perform_rag_search completes', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          result: {
            status: 'success',
            context: 'Remove infected lower leaves and keep foliage dry.',
          },
        }),
      })
    );

    const onTriggerSendText = vi.fn();
    const tools = createAgriculturalTools({
      backendUrl: 'http://localhost:3000',
      userId: 'user-1',
      sessionId: 'sess-1',
      onTriggerSendText,
    });

    const ragTool = tools.find((t) => t.name === 'perform_rag_search');
    await ragTool!.handler({ query: 'Tomato Early Blight' });

    expect(onTriggerSendText).not.toHaveBeenCalled();
    vi.advanceTimersByTime(500);

    expect(onTriggerSendText).toHaveBeenCalledTimes(1);
    const triggeredMessage = onTriggerSendText.mock.calls[0][0];
    expect(triggeredMessage).toContain('search_fertilizers');
    expect(triggeredMessage).toContain('2-3 suitable fertilizer names');
    expect(triggeredMessage).toContain('Remove infected lower leaves');
  });
});
