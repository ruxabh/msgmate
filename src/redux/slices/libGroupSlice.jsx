import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  libid:'',
  groupid:''
}

const libGroupSlice = createSlice({
  name:'libGroup',
  initialState,
  reducers:{
    transferLibId:(state,action)=>{
      console.log("transferLibId action called");
      console.log(action.payload);
      state.libid = action.payload;
    },
    transferGroupId:(state,action)=>{
      console.log(action.payload);
      state.groupid = action.payload;
    }
  }
});

export const {transferGroupId,transferLibId} = libGroupSlice.actions;

export default libGroupSlice.reducer