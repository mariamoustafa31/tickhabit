"use client";
import { store } from "@/store/store";
import { Provider } from "react-redux";
import RootProvider from "./RootProvider";
// Redux store. تقدر توصل components لشان كل  <Provider> بنلف كل التطبيق بـ 


export function AppProviders({ children }: { children: React.ReactNode }) {
  return <Provider store={store}> <RootProvider>{children}</RootProvider></Provider>;
}