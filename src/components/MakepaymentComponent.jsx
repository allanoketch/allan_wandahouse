import axios from "axios";
import { useState } from "react";
import { useLocation } from "react-router-dom";

const MakePaymentComponent = () => {
    const { product } = useLocation().state || {}
    let [phone, setPhone] = useState("")
    let [loading, setLoading] = useState("")
    let [error, setError] = useState("")
    let [success, setsuccess] = useState("")
    const img_url = "https://allan-o.alwaysdata.net/static/images/"

    console.log(product)

    const handlesubmit = async (e) => {
        e.preventDefault()
        setError("")
        setsuccess("")
        setLoading("Please wait...")

        try {
            const data = new FormData()
            data.append("ammount", product.product_cost)
            data.append("phone", phone)

            const response = await axios.post("https://kmuturi.alwaysdata.net/api/mpesa_payment")
            console.log(response)
            if (response.status === 200) {
                setLoading("")
                setsuccess(response.data.message)
            }

        } catch (error) {
            setLoading("")
            setError(error.message)
        }
    }

    return (
        <div className="row justify-content-center mt-3">
            <h2>LIPA NA M-PESA</h2>
            <div className="col-md-3">

                <img src={img_url + product.product_image} className="rounded img-thumbnail" alt="" />
            </div>
            <div className="col-md-3">
                <h2 className="text-dark">{product.product_name}</h2>
                <h5 className="text-primary">{product.product_category}</h5>
                <p className="text-muted">{product.product_description}</p>
                <p className="text-warning">{product.product_cost}</p>
                <hr />
                <h3 className="text-warning">{loading}</h3>
                <h6 className="text-danger">{error}</h6>
                <h6 className="text-success">{success}</h6>
                <form onSubmit={handlesubmit} >
                    <input type="text"
                        className="form-control"
                        readOnly
                        value={product.product_cost}
                        placeholder="Enter ammount" />
                    <input type="tel"
                        className="form-control"
                        onChange={(e) => { setPhone(e.target.value) }}
                        value={phone}
                        placeholder="Enter Number 254xxxxxxxxx" />
                </form>
                <button className="btn btn-dark">Pay now</button>
            </div>
        </div>
    )
}
export default MakePaymentComponent;
