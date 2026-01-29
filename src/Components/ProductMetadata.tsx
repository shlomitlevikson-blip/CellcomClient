import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

type ProductMetadata = {
    productId: string;
    tags: string[];
    views: number;
};

function ProductMetadataPage() {
    const { productId } = useParams<{ productId: string }>();
    const navigate = useNavigate();

    const [metadata, setMetadata] = useState<ProductMetadata | null>(null);
    const [error, setError] = useState<string | null>(null);

    const token = localStorage.getItem("token");

    useEffect(() => {
        if (!productId || !token) return;

        const loadMetadata = async () => {
            try {
                const response = await fetch(
                    `https://localhost:7153/api/personalarea/product/${productId}/metadata`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                if (!response.ok) {
                    throw new Error("Metadata not found");
                }

                const data = await response.json();
                setMetadata(data);
            } catch (err) {
                setError("Failed to load metadata from MongoDB");
            }
        };

        loadMetadata();
    }, [productId, token]);

    if (!token) return <div>Please login</div>;

    return (
        <div>
            <h3>Product Metadata</h3>

            <button onClick={() => navigate(-1)}>⬅ Back</button>

            {error && <p style={{ color: "red" }}>{error}</p>}

            {metadata ? (
                <div style={{ marginTop: "20px" }}>
                    <p><strong>Product ID:</strong> {metadata.productId}</p>
                    <p><strong>Views:</strong> {metadata.views}</p>
                    <p><strong>Tags:</strong></p>
                    <ul>
                        {metadata.tags.map((tag, index) => (
                            <li key={index}>{tag}</li>
                        ))}
                    </ul>
                </div>
            ) : (
                !error && <p>Loading metadata...</p>
            )}
        </div>
    );
}

export default ProductMetadataPage;