import { useRef, useState } from 'react'
import { getGifsByquery } from '../actions/get-gifs-by-query.action';
import type { Gif } from '../interfaces/gif.interface';

//const gifsCache: Record<string, Gif[]> = {};
export const useGifs = () => {
    const [previousTerms, setPreviousTerms] = useState<string[]>([])
    const [gifs, setGifs] = useState<Gif[]>([])
    const gifsCache = useRef<Record<string, Gif[]>>({});
    const handleTermClicker = async (term: string) => {

        if (gifsCache.current[term]) {
            setGifs(gifsCache.current[term]);
            return;
        };
        const gifs = await getGifsByquery(term);
        setGifs(gifs);
        gifsCache.current[term] = gifs;
    };

    const handleSearch = async (query: string) => {
        query = query.toLowerCase().trim();
        if (query.length === 0) return;
        if (previousTerms.includes(query)) return;
        setPreviousTerms([query, ...previousTerms].slice(0, 8));
        const gifs = await getGifsByquery(query)
        setGifs(gifs)
        gifsCache.current[query] = gifs
        console.log({ query });
    };

    return {

        //Methods
        gifs,
        //PROPS
        handleSearch,
        handleTermClicker,
        previousTerms,
    }
}
