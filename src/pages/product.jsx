import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import AccordionGallery from '../Component/AccordionGallery.jsx';
import usePageMetadata from '../hooks/usePageMetadata';

function Product() {
    const { id } = useParams();
    const [data, setData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    usePageMetadata(
        error ? 'Product unavailable' : data?.title || 'Product',
        data?.description || 'View product pricing, availability, and specifications in the Doom Store catalog.'
    );

    useEffect(() => {
        const controller = new AbortController();

        async function loadProduct() {
            setIsLoading(true);
            setError('');

            try {
                const response = await fetch(`https://dummyjson.com/products/${id}`, {
                    signal: controller.signal,
                });

                if (!response.ok) {
                    throw new Error(`Request failed (${response.status}).`);
                }

                setData(await response.json());
            } catch (requestError) {
                if (controller.signal.aborted) return;

                console.error('Failed to load product details:', requestError);
                setError(requestError instanceof Error
                    ? requestError.message
                    : 'An unexpected error occurred.');
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        }

        loadProduct();
        return () => controller.abort();
    }, [id]);

    if (isLoading) {
        return (
            <div className="Content-box p-4 sm:p-6" role="status">
                Loading product details...
            </div>
        );
    }

    if (error) {
        return (
            <div className="Content-box space-y-4 p-4 sm:p-6" role="alert">
                <p>Unable to load this product: {error}</p>
                <Link to="/products" className="button inline-block">
                    Back to products
                </Link>
            </div>
        );
    }

    if (!data) return null;

    const imageUrls = Array.isArray(data.images) && data.images.length > 0
        ? data.images
        : data.thumbnail
            ? [data.thumbnail]
            : [];
    const images = imageUrls.map((url, index) => ({
        image: url,
        label: `${data.title} image ${index + 1}`,
    }));
    const discount = Number(data.discountPercentage) || 0;
    const price = Number(data.price);
    const originalPrice = discount > 0 && discount < 100
        ? price / (1 - discount / 100)
        : null;
    const formatPrice = value => new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(value);
    const dimensions = data.dimensions
        ? `${data.dimensions.width} × ${data.dimensions.height} × ${data.dimensions.depth} cm`
        : null;
    const details = [
        ['Brand', data.brand],
        ['Category', data.category],
        ['SKU', data.sku],
        ['Weight', data.weight != null ? `${data.weight} g` : null],
        ['Dimensions', dimensions],
        ['Warranty', data.warrantyInformation],
        ['Shipping', data.shippingInformation],
        ['Returns', data.returnPolicy],
        ['Minimum order', data.minimumOrderQuantity],
    ].filter(([, value]) => value != null && value !== '');
    const reviews = Array.isArray(data.reviews) ? data.reviews : [];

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
                    <p className="mb-2 text-sm capitalize text-gray-300">
                        {data.category}
                    </p>
                    <h1 className="mt-2 break-words text-3xl! sm:mt-7 sm:text-4xl! lg:text-5xl!">
                        {data.title}
                    </h1>
                    {data.brand && (
                        <p className="mt-3 text-gray-300">Brand: {data.brand}</p>
                    )}
                    <p className="mt-3">
                        Rating: {Number(data.rating).toFixed(1)} / 5
                        {reviews.length > 0 && ` (${reviews.length} reviews)`}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                        <span className="text-3xl font-bold">
                            {Number.isFinite(price) ? formatPrice(price) : 'Price unavailable'}
                        </span>
                        {originalPrice && (
                            <span className="text-gray-400 line-through">
                                {formatPrice(originalPrice)}
                            </span>
                        )}
                        {discount > 0 && (
                            <span className="discount">-{discount}%</span>
                        )}
                    </div>

                    <p className="mt-3">
                        {data.availabilityStatus || `${data.stock ?? 0} in stock`}
                    </p>
                    <p className="mt-5 leading-relaxed text-gray-200">
                        {data.description}
                    </p>

                    {Array.isArray(data.tags) && data.tags.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-2" aria-label="Product tags">
                            {data.tags.map(tag => (
                                <span key={tag} className="rounded-full border border-primary/40 px-3 py-1 text-sm capitalize">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {details.length > 0 && (
                <section className="mt-8 border-t border-primary/30 pt-6">
                    <h2 className="mb-4 text-2xl font-bold">Product details</h2>
                    <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {details.map(([label, value]) => (
                            <div key={label} className="min-w-0">
                                <dt className="text-sm text-gray-400">{label}</dt>
                                <dd className="mt-1 break-words">{value}</dd>
                            </div>
                        ))}
                    </dl>
                </section>
            )}

            {reviews.length > 0 && (
                <section className="mt-8 border-t border-primary/30 pt-6">
                    <h2 className="mb-4 text-2xl font-bold">Customer reviews</h2>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {reviews.map((review, index) => (
                            <article key={`${review.reviewerEmail}-${index}`} className="rounded-xl border border-primary/30 bg-black p-4">
                                <div className="flex flex-wrap justify-between gap-2">
                                    <h3 className="font-semibold">{review.reviewerName}</h3>
                                    <span>Rating: {review.rating} / 5</span>
                                </div>
                                <p className="mt-3">{review.comment}</p>
                                {review.date && (
                                    <p className="mt-3 text-sm text-gray-400">{review.date}</p>
                                )}
                            </article>
                        ))}
                    </div>
                </section>
            )}
        </div>
    )
}

export default Product
