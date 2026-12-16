import { useState } from "react";
import { Link , useNavigate } from "react-router-dom";
import {useAuth} from "../hooks/useAuth";
import { AuthLayout, Field, TextInput, PrimaryButton, Spinner, Alert } from "../../../components/ui";
import {roleRedirect} from '../../../utils/roleRedirect'

 
function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const {loading, error, login}  = useAuth();
    const navigate = useNavigate()

    const handlelogin = async ()=>{
        if(!email || !password){
            alert("Please enter email and password");
            return;
        }

        try{
            const response = await login({ email, password});

            localStorage.setItem("token", response.token);
            localStorage.setItem("user", JSON.stringify(response.user));

            const dashboardPath = roleRedirect(
                response.user.role
            );



            console.log("Login Successful: ", response);

            alert("Login Successful!");

            navigate(dashboardPath, {replace : true});
    
        }catch(err){
            console.log("Login failed: ", err)
        }
    }

    return (
        <AuthLayout
            title="Welcome back 👋"
            subtitle="Log in to access your notes and visits."
            footer={
                <>
                    Don't have an account?{" "}
                    <Link to="/signup" className="text-blue-600 font-semibold hover:underline">
                        Create one
                    </Link>
                </>
            }
        >
            <form
                className="space-y-5"
                onSubmit={(event) => { event.preventDefault(); handlelogin(); }}
                noValidate
            >
                <Field id="email" label="Email address">
                    <TextInput
                        id="email"
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="you@example.com"
                    />
                </Field>

                <Field id="password" label="Password">
                    <TextInput
                        id="password"
                        type="password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        placeholder="••••••••"
                    />
                </Field>

                {/* Error message from the backend (e.g. wrong password) */}
                {error && <Alert type="error">{error}</Alert>}

                <PrimaryButton type="submit" disabled={loading} className="w-full py-3.5">
                    {loading ? (<><Spinner /> Logging in...</>) : "Log in"}
                </PrimaryButton>
            </form>
        </AuthLayout>
    );
}

export default Login;
