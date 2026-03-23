import { useState } from "react";
import axios from "axios";
import NavbarComponent from "./NavbarComponet";

const AddProductComponent = () => {
    let [product_name, setProductName] = useState("")
    let [product_description, setProductDescrition] = useState("")
    let [product_cost, setProductCost] = useState("")
    let [product_category, setProductCategory] = useState("")
    let [product_image, setProductImage] = useState("")

    let [loading, setLoading] = useState("")
    let [error, setError] = useState("")
    let [success, setSuccess] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")
        setSuccess("")
        setLoading("Please wait...")
        try {
            const product_data = new FormData()
            product_data.append("product_name", product_name)
            product_data.append("product_cost", product_cost)
            product_data.append("product_category", product_category)
            product_data.append("product_description", product_description)
            product_data.append("product_image", product_image)

            const responce = await axios.post("https://allan-o.alwaysdata.net/api/add_product", product_data)
            console.log(responce)

            if (responce.status === 200) {
                setLoading("")
                setSuccess(responce.data.message)
                //clear
                setProductName("")
                setProductCategory("")
                setProductImage("")
                setProductCost("")
                setProductDescrition("")
            }
        } catch (error) {
            setSuccess("")
            setLoading("")
            setError(error.message)
        }
    }
    return (
        <div className="row justify-content-center my-3">
            <NavbarComponent />
            <div className="col-md-6 card shadow p-4">
                <h2>Add Product</h2>
                <h5 className="text-warning">{loading}</h5>
                <h5 className="text-danger">{error}</h5>
                <h5 className="text-success">{success}</h5>

                <form onSubmit={handleSubmit}>
                    <input type="text"
                        className="form-control"
                        required placeholder="Enter product name"
                        value={product_name}
                        onChange={(e) => { setProductName(e.target.value) }} />
                    <br />
                    <input type="number" className="form-control"
                        required placeholder="Enter product cost"
                        value={product_cost}
                        onChange={(e) => { setProductCost(e.target.value) }} />
                    <br />
                    <select className="form-select"
                        required
                        onChange={(e) => { setProductCategory(e.target.value) }}>
                        <option value="">select category</option>
                        <option value="televisions">tv</option>
                        <option value="phones">phones</option>
                        <option value="laptops">laptops</option>
                        <option value="accessories">accessories</option>
                    </select>
                    <br />
                    <textarea
                        required
                        value={product_description}
                        onChange={(e) => { setProductDescrition(e.target.value) }}
                        rows="7"
                        className="form-control"></textarea>
                    <br />
                    <label htmlFor="" className="form-label">Product image</label>
                    <input type="file"
                        accept="image/*"
                        required
                        onChange={(e) => (setProductImage(e.target.files[0]))}
                        className="form-control" />
                    <br />
                    <button className="btn btn-dark">Add Product</button>
                </form>
            </div>

        </div>
    )
}
export default AddProductComponent;
