import  { useState } from "react";
import { login } from "../api";
import { Link, useNavigate } from "react-router-dom";
const Login = ({ setToken }: any) => {
    const navigate = useNavigate();
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");

    const submit = async () =>{
          const res:any = await login({email,password})
          setToken(res.data.data.session.access_token);
          localStorage.setItem("accessToken", res.data.data.session.access_token);
          navigate("/courses");
    }
    return(
        <div>
            <h2>Login</h2>
            <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
            <input
                type="password"
                placeholder="Password"
                onChange={e => setPassword(e.target.value)}
            />
            <button onClick={submit}>Login</button>
            <p>
                No account? <Link to="/signup">Signup</Link>
            </p>
        </div>
    )
}
export default Login;