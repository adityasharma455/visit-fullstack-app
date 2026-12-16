import api from ('../../../services/api');

export const createManagerApi = async (managerData)=>{
    const response = await api.post(
        '/api/users/create-manager', managerData
    );
    return response.data;
};

export const createSalesPersonApi = async(salespersonData) =>{
    const response = await api.post(
        '/api/users/create-salesperson',
        salespersonData
    );
    return response.data;
};

export const getMyTeamApi = async()=>{
    const response = await api.get("/api/users/my-team");
    return response.data;
};

export const getAllUsersApi = async() => {
    const response = await api.get("/api/users/all");
    return response.data
}