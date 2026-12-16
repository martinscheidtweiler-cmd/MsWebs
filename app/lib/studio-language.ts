
"use client";
import {useEffect,useState} from "react";
export type Lang="nl"|"en"|"fr";
export function useStudioLanguage(){
 const [lang,setLang]=useState<Lang>("nl");
 useEffect(()=>{const q=new URLSearchParams(location.search).get("lang");const v=q||localStorage.getItem("ms-language");if(v==="nl"||v==="en"||v==="fr"){setLang(v);document.documentElement.lang=v;localStorage.setItem("ms-language",v);}},[]);
 function change(value:Lang){setLang(value);localStorage.setItem("ms-language",value);document.documentElement.lang=value;const u=new URL(location.href);u.searchParams.set("lang",value);history.replaceState(null,"",u);}
 return [lang,change] as const;
}
export function localLink(path:string,lang:Lang){const [url,hash]=path.split("#");return url+(url.includes("?")?"&":"?")+"lang="+lang+(hash?"#"+hash:"");}
