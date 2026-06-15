export type TUserRole = "super_admin" | "admin" | "editor" | "client" | "user";
export interface TUser { id: string; email: string; name: string; role: TUserRole; createdAt: string; }
export interface TApiResponse<T> { data: T; message?: string; success: boolean; }
export interface TLead { id: string; name: string; email: string; company?: string; service?: string; message: string; status: string; createdAt: string; }
export interface TPOC { id: string; title: string; slug: string; desc: string; tags: string[]; demoUrl: string; thumbnail?: string; }
export interface TChatMessage { id: string; role: "user" | "assistant"; content: string; }
