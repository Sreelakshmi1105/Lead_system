import  {serverURL}  from "./serverURL";
import commonAPI from "./commonAPI";


// ADD LEAD
export const addLeadAPI = async (reqBody) => {
return await commonAPI("POST",`${serverURL}/api/leads/add`,reqBody,{});
};

//get lead
export const getLeadsAPI = async () => {
    return await commonAPI("GET",`${serverURL}/api/leads/all`,{},{})    
}

//update lead
export const updateLeadAPI = async (id,reqBody) => {
    return await commonAPI("PUT",`${serverURL}/api/leads/update/${id}`,reqBody,{})    
}

    //delete lead
export const deleteLeadAPI = async (id) => {
    return await commonAPI("DELETE",`${serverURL}/api/leads/delete/${id}`,{},{})    
}
