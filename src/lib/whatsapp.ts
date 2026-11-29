import { siteConfig } from "@/config/site";
export function whatsappUrl(message?:string){const base=siteConfig.whatsappUrl; return message?`${base}?text=${encodeURIComponent(message)}`:base}
export function defaultWhatsappMessage(){return "Hello! I am interested in your detailing services. Could you please provide more information?"}
