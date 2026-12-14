import {useState} from 'react'
import { useAuth}  from "../hooks/useAuth"
import { useNavigate, Link } from 'react-router-dom'
import { AuthLayout, Field, TextInput, PrimaryButton, Spinner, Alert } from "../../../components/ui";

function SignUp(){
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const navigate = useNavigate();
    const {loading, error , signUp} = useAuth();

    const handelSignup = async ()=>{
        if(!name || !email || !password || !confirmPassword){
            alert("Please fill the fields")
            return;
        };

        if(password !== confirmPassword){
            alert("Pasword do not match")
            return;
        };

        try{
            const response  = await signUp({name, email, password});
            localStorage.setItem("token", response.token);
            localStorage.setItem("user", JSON.stringify(response.user));
            
            console.log("Signup Successful", response);

            alert("Account created successfully")

            navigate("/login")

        }catch(error){
            console.log("Signup failed : ", error);

        }
    }
    

    return(
        <AuthLayout
            title="Create account"
            subtitle="Join us and start organizing your notes and visits."
            footer={
                <>
                    Already have an account?{" "}
                    <Link to='/login' className='text-blue-600 font-semibold hover:underline'>
                        Log in
                    </Link>
                </>
            }
        >
            <form
                className='space-y-5'
                onSubmit={(event) => { event.preventDefault(); handelSignup(); }}
                noValidate
            >
                <Field id="name" label="Full name">
                    <TextInput
                        id='name'
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(event)=> setName(event.target.value)}
                        placeholder='e.g. Priya Sharma'
                    />
                </Field>

                <Field id="email" label="Email address">
                    <TextInput
                        id='email'
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        value={email}
                        onChange={(event)=>setEmail(event.target.value)}
                        placeholder='you@example.com'
                    />
                </Field>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Field id="password" label="Password">
                        <TextInput
                            id='password'
                            type="password"
                            autoComplete="new-password"
                            value={password}
                            onChange={(event)=> setPassword(event.target.value)}
                            placeholder='••••••••'
                        />
                    </Field>

                    <Field id="confirmPassword" label="Confirm password">
                        <TextInput
                            id='confirmPassword'
                            type="password"
                            autoComplete="new-password"
                            value={confirmPassword}
                            onChange={(event)=>{
                                setConfirmPassword(event.target.value)
                            }}
                            placeholder='••••••••'
                        />
                    </Field>
                </div>

                {/* Error message from the backend */}
                {error && <Alert type="error">{error}</Alert>}

                <PrimaryButton type="submit" disabled={loading} className="w-full py-3.5">
                    {loading ? (<><Spinner /> Creating account...</>) : "Create account"}
                </PrimaryButton>
            </form>
        </AuthLayout>
    )
}

export default SignUp;
