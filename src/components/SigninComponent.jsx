import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import NavbarComponent from "./NavbarComponet";

const SigninComponent = () => {
    let [email, updateEmail] = useState("")
    let [password, updatePassword] = useState("")
    let [loading, setloading] = useState("")
    let [error, seterror] = useState("")
    let [success, setsuccess] = useState("")

    // hook useNavigate for automatically changing the route /url
    let navigator = useNavigate()
    const handleSubmit = async (e) => {

        e.preventDefault();
        seterror("")
        setsuccess("")
        setloading("Please wait...")

        try {
            //create form data
            const user_data = new FormData();
            //add the email and password
            user_data.append("email", email)
            user_data.append("password", password)

            //use axios to send data to the server and get responce
            const response = await axios.post("https://allan-o.alwaysdata.net/api/signin", user_data)
            console.log(response)
            if (response.data.user) {
                setloading("")
                setsuccess(response.data.message)
                localStorage.setItem("user", JSON.stringify(response.data.user))
                navigator("/")
            } else {
                setloading("")
                seterror(response.data.message)
            }

        } catch (error) {
            setloading("")
            seterror(error.message)

        }
    }
    return (
        <div className="row justify-content-center mt-4">
            <NavbarComponent />
            <div className="col-md-6 card shadow p-4">
                <h2>Sign in</h2>
                <h5 className="text-warning">{loading}</h5>
                <h5 className="text-danger">{error}</h5>
                <h5 className="text-success">{success}</h5>
                <form onSubmit={handleSubmit}>
                    <input type="Email" className="form-control my-2"
                        onChange={(e) => { updateEmail(e.target.value) }}
                        placeholder="Enter Email" />

                    <input type="password" className="form-control my-2"
                        onChange={(e) => { updatePassword(e.target.value) }}
                        placeholder="Enter password" />

                    <button className="btn btn-dark my-2">Sign In</button>
                    <br />
                    <Link to="/Sign in">Don't have an account? Sign In</Link>
                </form>
            </div>


        </div>
    )
}
export default SigninComponent;