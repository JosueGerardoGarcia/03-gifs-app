import { describe, expect, test } from 'vitest';
import { giphyApi } from './giphy.api';

describe('GiphyAPI', () => {
    test('Should be configured correctly', () => {
        expect(giphyApi.defaults.baseURL).toBe('https://api.giphy.com/v1/gifs');
        expect(giphyApi.defaults.params).toStrictEqual({
            'language': 'es',
            'api_key': import.meta.env.VITE_GIPHY_API_KEY
        })
    })
})