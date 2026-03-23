import { commonAPI } from "./commonApi"
import { serverURL } from "./serverUrl"

export const addMenuApi=async(reqBody,reqHeader)=>{
    return await commonAPI("POST",`${serverURL}/add-menu`,reqBody,reqHeader)
}


export const getMenuApi=async()=>{
    return await commonAPI("GET",`${serverURL}/get-menu`)
}