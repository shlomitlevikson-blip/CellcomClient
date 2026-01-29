import { useEffect,useState } from "react";
import { useNavigate } from "react-router-dom";

function Product() {

    const [frmError, setFrmError] = useState<string | null>(null);

    const[ProductID, setProductID] = useState("");
    const[ProductName, setProductName] = useState("");
    const[Price, setPrice] = useState(0);
    const[Currency, setCurrency] = useState("");
    const[productErrorMessage, setProductErrorMessage]= useState("");
    const[productSuccessMessage, setProductSuccessMessage]= useState("");
    const [isEditMode, setIsEditMode] = useState(false);
    const [image, setImage] = useState<File | null>(null);

    const token = localStorage.getItem("token");

    useEffect(() => {
        if (!token) {
            setFrmError("You are not logged in");
        }
    }, [token]);

    if (!token) {
        return <div>Please login</div>;
    }

    type ProductItm = {
        productID: string;
        productName: string;
        price: number;
        currency: string;
        imageUrl:string;
    };

    const [products, setProducts] = useState<ProductItm[]>([]);
    const navigate = useNavigate();

    const loadProducts = async () => {
        try {
            const response = await fetch("https://localhost:7153/api/personalarea/showAllProducts",{
                method:"GET",
                headers:{
                    "Content-Type":"application/json",
                    "Authorization": `Bearer ${token}`,
                },
            });

            if (!response.ok) {
                if (response.status === 401) {
                    localStorage.removeItem("token");
                    navigate("/login");
                    return;
                }
                setProductErrorMessage ("Failed to load products from server: "+JSON.stringify(response));
                throw new Error("Failed to load products");
            }
            setIsEditMode(false);
            const data = await response.json();
            setProducts(data);
            } catch (error) {
            console.error(error);
            setFrmError("Failed to load products");
        }
    }

    useEffect(() => {
    
        loadProducts();
    }, []);

    const clearForms = async () => {
        setProductID("");
        setProductName("");
        setPrice(0);
        setCurrency("");
    }

    const handleFormBeforeSubmit = async () => {
        // reset error
        setFrmError(null);

        if (!ProductID.trim()) {
            setFrmError("Product ID is required");
            return false;
        }

        if (!ProductName.trim()) {
            setFrmError("Product Name is required");
            return false;
        }

        if (!Currency.trim()) {
            setFrmError("Currency is required");
            return false;
        }

        if (Price <= 0 || isNaN(Price)) {
            setFrmError("Price must be greater than 0");
            return false;
        }

        return true;
    }

    const UpdateProductForm= (prod:ProductItm) =>
    {
        setCurrency(prod.currency);
        setPrice(prod.price);
        setProductID(prod.productID);
        setProductName(prod.productName);

        setIsEditMode(true);
    }

    const DeleteProductForm = async (prodD: ProductItm) => {
        if (!prodD.productID) {
            setFrmError("Your product id is empty");
            return;
        }

        try {
            const response = await fetch(
                `https://localhost:7153/api/personalarea/deleteProduct/${prodD.productID}`,
                {
                    method: "DELETE",
                    headers: {
                        "Authorization": `Bearer ${token}`,
                    },
                }
            );

            if (response.ok) {
                setProductSuccessMessage(`Product ${prodD.productID} deleted`);
                loadProducts();
            } else {
                setProductErrorMessage("Failed to delete product");
            }
        } catch (error) {
            console.error(error);
            setProductErrorMessage("Delete request failed");
        }
    };


      
    const handleAddProduct = async(e:React.FormEvent) =>
    {
        e.preventDefault();
        
        if (await handleFormBeforeSubmit() == false)
        {
            return;
        }

        try{
            setFrmError("");

            const url = isEditMode
                ? `https://localhost:7153/api/personalarea/updateProduct/${ProductID}`
                : "https://localhost:7153/api/personalarea/addProduct";

            const method = isEditMode ? "PUT" : "POST";

            const formData = new FormData();
            formData.append("ProductID", ProductID);
            formData.append("ProductName", ProductName);
            formData.append("Price", Price.toString());
            formData.append("Currency", Currency);

            if (image) {
                formData.append("Image", image);
            }

            const response = await fetch(url,{
                method:method,
                headers:{
                    "Authorization": `Bearer ${token}`,
                },
                body: formData,
            });

            if (!response.ok)
            {
                setProductErrorMessage("Adding product - response is failure");
                setProductSuccessMessage("");
                clearForms();
                loadProducts();
                throw new Error("Request failed");
            }


            setProductSuccessMessage(
                isEditMode ? "Product updated successfully" : "Product added successfully"
            );
            setProductErrorMessage("");
            clearForms();

            loadProducts();
        }
        catch (error){
            console.error(error);
            setProductErrorMessage("Error message catch exception: "+JSON.stringify(error));
            setProductSuccessMessage("");
            clearForms();
            loadProducts();
        }
    }

    return (<div>
      <h3>Products page</h3>
      
      <h4>All products</h4>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
        {products.map((p) => (
            <div key={p.productID} className="owl-item">
                <div className="imageRow">
                    {
                        p.imageUrl && (
                            <img
                                src={`https://localhost:7153${p.imageUrl}`}
                                alt={p.productName}
                                style={{ width: "150px", height: "auto" }}
                            />
                        )
                    }
               </div>
                <h4 className="title text-center">{p.productName}</h4>
                <p className="price text-right center_price">
                    {p.price} {p.currency}
                </p>
                <p className="buttonrow">
                    <button type="button" onClick={() => UpdateProductForm(p)}>Update</button>
                    <button type="button" onClick={() => DeleteProductForm(p)}>Delete</button>
                </p>
                <div className="buttonRow">
                    <button
                        type="button"
                        onClick={() => navigate(`/product/${p.productID}/metadata`)}>
                        See metadata
                    </button>   
                </div>
            </div>
        ))}
      </div>


      <h4>Add Product form</h4>

      <form onSubmit={handleAddProduct}>

        {frmError && (
            <div style={{color:"red", marginBottom:"10px"}}>
                {frmError}
            </div>
        )}

        {productErrorMessage && (
            <div style={{color:"red", marginBottom:"10px"}}>
                {productErrorMessage}
            </div>
        )}

        {productSuccessMessage && (
            <div style={{color:"green", marginBottom:"10px"}}>
                {productSuccessMessage}
            </div>
        )}

        <div>
            <label>ProductID</label>
            <input type="text" placeholder="ProductID" value={ProductID} 
            onChange={e => setProductID(e.target.value)}/>
        </div>
        <div>
            <label>ProductName</label>
            <input type="text" placeholder="ProductName" value={ProductName} 
            onChange={e => setProductName(e.target.value)}/>
        </div>
        <div>
            <label>Price</label>
            <input type="number"
            placeholder="Price" value={Price} step="1"
            onChange={e => setPrice(Number(e.target.value))}/>
        </div>
        <div>
            <label>Currency</label>
            <input type="text" placeholder="Currency" value={Currency} 
            onChange={e => setCurrency(e.target.value)}/>
        </div>
        <input
            type="file"
            accept="image/*"
            onChange={(e) => {
                if (e.target.files?.length) {
                    setImage(e.target.files[0]);
                }
            }}
        />
        <div>
            <button type="submit">{isEditMode ? "Update Product" : "Add Product"}</button>

            {isEditMode && (
                <button type="button" onClick={clearForms}>
                    Cancel
                </button>
            )}
        </div>
    </form>
    </div>)
}

export default Product
