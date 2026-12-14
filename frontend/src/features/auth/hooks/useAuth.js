import { useState } from "react";
import { registerUser, loginUser } from "../services/api";


export function useAuth(){
    const[loading, setLoading] = useState(false);
    const[error, setError] = useState("");
    
    const signUp = async (userData) =>{
        try{
            setLoading(true);
            setError("");

            const data = await registerUser(userData);

            return data;

        }catch(error){
            console.log("Backend Error: ", error.response?.data);
            setError(
                error.response?.data?.message || "Signup failed"
            );

            throw error;
        }
        finally{
            setLoading(false)
        }

    };

    const login = async (credentials) => {
        try{
            setLoading(true);
            setError("");
            
            const data = await loginUser(credentials);

            return data;

        }
        catch(error){
            setError(
                error.response?.data?.message || "Login failed"
            );
            throw error;
        }
        finally{
            setLoading(false)
        }
    };

    return {
        signUp,
        login,
        loading,
        error
    };
}