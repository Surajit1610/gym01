"use client";

import {createContext,useContext,useState,type ReactNode} from "react";
import type {plans,programs} from "../data/gym";

type TrialIntent =
 | {kind:"plan"; name:(typeof plans)[number]["name"]}
 | {kind:"program"; name:(typeof programs)[number]["name"]};

const TrialContext=createContext<{intent:TrialIntent|null;setIntent:(intent:TrialIntent|null)=>void}>({
 intent:null,
 setIntent:()=>{},
});

export function TrialIntentProvider({children}:{children:ReactNode}){
 const [intent,setIntent]=useState<TrialIntent|null>(null);
 return <TrialContext.Provider value={{intent,setIntent}}>{children}</TrialContext.Provider>;
}

export function useTrialIntent(){
 return useContext(TrialContext);
}

export function TrialLink({className,children}:{className:string;children:ReactNode}){
 const {setIntent}=useTrialIntent();
 return <a className={className} href="#trial" onClick={()=>setIntent(null)}>{children}</a>;
}
