import Overview from '../Component/overview';
import { useState, useEffect } from 'react';
import usePageMetadata from '../hooks/usePageMetadata';



function Products() {
    usePageMetadata('Products', 'Browse the Doom Store product catalog and view product details.');
    const [items, setItems] = useState([]);
    useEffect(() => {
        fetch("https://dummyjson.com/products")
            .then((res) => res.json())
            .then((json) => {
                setItems(json.products);
            });
    }, []);
    return (
        <div className='Content-box'>
            <h4 className='p-4'>Products</h4>
            <div className="overview-boxes grid grid-cols-1 px-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {items.map((e) => {
                    return <Overview key={e.id}
                     Name={e.title} Number={"$" + e.price} thumbnail={e.thumbnail} discount={e.discountPercentage} id={e.id} day_30={false}/>
                })}
            </div>
        </div>
    )
}

export default Products