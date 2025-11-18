import {create} from 'zustand';
import api from '../lib/api';
import axios from 'axios'
import toast from 'react-hot-toast'

const BASE_URL = 'http://localhost:3001'

export const useAuthStore = create((set,get) => ({
   authUser:null,
   isSigningUp:false,
   isLoggingIn:false,

   signup: async(data) =>{
    set({isSigningUp:true});
    try {
        const res = await api.post("/signup",data)
        set({authUser:res.data});
        toast.success("Account created sucessfully");
    } catch (error) {
        toast.error(error.response.data.message);
    }
    finally {
      set({ isSigningUp: false });
    }
   },

   login:async(data) =>{
    set({isLoggingIn:true});
    try {
      const res = await api.post("/login", data);
      set({ authUser: res.data });
      toast.success("Logged in successfully");
    } catch (error) {
        toast.error(error.response.data.message);
    } finally {
      set({ isLoggingIn: false });
    }
   } ,

   logout:async() => {
    try {
        await api.post("/logout")
        set({authUser:null});
        toast.success("Logged out successfully");
    } catch (error) {
        toast.error(error.response.data.message);
    }
   }
    
}))