
interface PreviousProps {
    searches: string[],
    onLabelClicked: (term: string) => void
}

export const PreviousSearch = ({ searches, onLabelClicked }: PreviousProps) => {

    const terms = searches;



    return (
        <div className="previous-searches">
            <h2>Busquedas previas</h2>
            <ul className="previous-searches-list">
                {
                    terms.map(term => (
                        <li onClick={() => onLabelClicked(term)} key={term}>{term}</li>
                    ))
                }
            </ul>
        </div>
    )
}
