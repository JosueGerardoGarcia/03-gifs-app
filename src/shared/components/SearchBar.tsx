import { useEffect, useState, type KeyboardEvent } from 'react'
interface SearchProps {
    placeHolder?: string
    onQuery: (query: string) => void
}
export const CustomSearch = ({ placeHolder = 'Buscar', onQuery }: SearchProps) => {
    const [query, setQuery] = useState('');
    useEffect(() => {
        const timeoutId = setTimeout(() => { onQuery(query); }, 700);
        return () => { clearTimeout(timeoutId) }
    }, [query]);

    const handleSearch = () => {
        onQuery(query)
        // setQuery('')
    }
    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') onQuery(query)
    }
    return (
        <div className="search-container">
            <input placeholder={placeHolder} type="text" name="" id="" value={query} onChange={(event) => setQuery(event.target.value)}
                onKeyDown={handleKeyDown}
            />
            <button onClick={() => handleSearch}  >Buscar</button>
        </div>
    )
}
