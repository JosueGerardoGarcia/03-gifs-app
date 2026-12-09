import { GifsList } from './gifs/components/GifsList';
import { PreviousSearch } from './gifs/components/PreviousSearch';
import { CustomHeader } from './shared/components/CustomHeader';
import { CustomSearch } from './shared/components/SearchBar';
import { useGifs } from './gifs/hooks/useGifs';




export const GiftsApp = () => {
    const { handleSearch, previousTerms, handleTermClicker, gifs } = useGifs()

    return (
        <>
            {/* Header */}
            <CustomHeader title='Buscador de Gifs' description='Descubre y comparte el Gif perfecto'></CustomHeader>
            {/* Search */}
            <CustomSearch placeHolder='Buscar lo que quieras' onQuery={handleSearch}></CustomSearch>
            {/* Busquedas previas */}
            <PreviousSearch searches={previousTerms} onLabelClicked={handleTermClicker}></PreviousSearch>
            {/* GIFS */}
            <GifsList gifs={gifs}></GifsList>
        </>
    )
}