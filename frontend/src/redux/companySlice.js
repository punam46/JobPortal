import { createSlice } from "@reduxjs/toolkit";
const companySlice = createSlice({
    name: "company",
    initialState: {
        singleCompany: null,
        companies:[],
        searchcompanyByText:"",
    },
    reducers: {
        setSingleCompany: (state, action) => {
            state.singleCompany = action.payload;
        },
        setCompanies: (state, action) => {
            state.companies = action.payload;
        },
        setSearchcompanyByText:(state,action)=>{
            state.searchcompanyByText=action.payload;
        }
    }
 
})
export const { setSingleCompany ,setCompanies ,setSearchcompanyByText} = companySlice.actions;
export default companySlice.reducer;
