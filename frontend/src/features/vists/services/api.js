import api from '../../../services/api';

// Both functions return response.data, so callers must NOT add .data again.

export const createVisit = async(visit)=>{
    const response = await api.post('/api/visit/createVisit', visit);
    return response.data;   // { message, visit }
};

// GET, to match router.get on the backend. The backend knows the user from the token.
export const getAllVisits = async() =>{
    const response = await api.get('/api/visit/getAllVisits');
    return response.data;   // { message, count, visits }
};
