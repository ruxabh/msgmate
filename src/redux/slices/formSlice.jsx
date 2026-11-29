import { createSlice } from "@reduxjs/toolkit"

const initialState={
  messageText:'',
  userName:'',
  userMobile:'',
  userEmail:'',
}

const formSlice = createSlice({
  name:'formSlice',
  initialState,
  reducers:{
    transferMessage:(state,action)=>{
      state.messageText = action.payload;
    },
    transferuserInfo:(state,action)=>{
      state.userName = action.payload.name;
      state.userMobile = action.payload.mobile;
      state.userEmail = action.payload.email;
    }
  }
});

export const {transferMessage,transferuserInfo} = formSlice.actions;

export default formSlice.reducer