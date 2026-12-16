import type {Metadata} from "next";
import StableDesktop from "./workspace";
export const metadata:Metadata={title:"MS Stable",robots:{index:false,follow:false}};
export default function Page(){return <StableDesktop/>;}
