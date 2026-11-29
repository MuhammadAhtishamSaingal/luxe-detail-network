import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
export function Logo({dark=false}:{dark?:boolean}){return <Link href="/" className="flex items-center gap-3" aria-label={`${siteConfig.name} home`}><Image src="/logo/luxe-detail-network-icon.svg" alt="" width={42} height={42}/><div><div className={`text-[15px] font-bold leading-tight ${dark?"text-white":"text-slate-900"}`}>{siteConfig.name.toUpperCase()}</div><div className="mt-1 text-[9px] font-semibold tracking-[0.25em] text-[#B89B5E]">PREMIUM DETAILING</div></div></Link>}
