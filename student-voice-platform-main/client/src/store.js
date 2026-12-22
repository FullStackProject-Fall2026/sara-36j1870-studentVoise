import { configureStore } from "@reduxjs/toolkit";
import  UserSlice  from "./features/UserSlice";
import  ReportSlice  from "./features/ReportSlice";
import  ReplySlice  from "./features/ReplySlice";
import  BuildingSlice  from "./features/BuildingSlice";

export const store=configureStore({
    reducer:{user:UserSlice,report:ReportSlice,reply:ReplySlice,building:BuildingSlice}
});
