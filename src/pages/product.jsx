import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import AccordionGallery from '../Component/AccordionGallery.jsx'




function Product() {
    const { id } = useParams();
    const [data, setData] = useState('');
    const [images, setImages] = useState([]);

    useEffect(() => {
        fetch(`https://dummyjson.com/products/${id}`)
            .then((response) => response.json())
            .then((data) => {
                setData(data)
                setImages(
                    (data.images ?? []).map((url, index) => ({
                        image: url,
                        label: `${data.title} image ${index + 1}`,
                    }))
                );

            }
            )
            .catch((error) => { console.log('error ' + error) })

    }, [id])


    return (
        <div className="Content-box p-4 sm:p-6">
            <div className="images-info grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
                <div className="images min-w-0">
                    {images.length > 0 && (
                        <AccordionGallery
                            items={images}
                            defaultIndex={0}
                            className="max-[520px]:!h-[320px]"
                        />
                    )}
                </div>
                <div className="info min-w-0">
                    <h1 className="mt-2 text-3xl! break-words sm:mt-7 sm:text-4xl! lg:text-5xl!">
                        {data.title}
                    </h1>
                </div>
            </div>
        </div>
    )
}

export default Product