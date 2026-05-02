import { createSlice } from "@reduxjs/toolkit";

const initialState={
    prets:[
        // {
        //     ID:"1",
        //     Date_creation:"12/12/2024",
        //     Objet:"testing",
        //     Solde_Courant:"100000",
        //     Observation:"in progress",
        //     Prêteur:"état",
        //     Devise:"1230000",
        //     Nombre_Tranche:"23",
        //     Date_ENCHANGE:"12/12/2024",
        //     Montant_Capitale:"1000000",
        //     Montant_Tinieret:"1000",
        //     Montant_Comission:"12333",
        //     Actions:"go"
        // } 
    ]
}

const PretSlice=createSlice({
    "name":"pret",
    initialState,
    reducers:{
        addPret:(state,action)=>{
            state.prets.push(action.payload)
        }
    }
})

export default PretSlice.reducer
export const{addPret}=PretSlice.actions