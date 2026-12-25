import usePageMetadata from '../hooks/usePageMetadata';

function Sales() {
    usePageMetadata('Sales', 'Review sales activity in the Doom Store dashboard.');

    return (
        <>
            <h1>Sales Page</h1>
        </>
    )
}

export default Sales