
import { Headers, HeadersFile, getImageUrl } from "./header";

const apiUrl = process.env.REACT_APP_API_URL;

export const auth = `${apiUrl}/auth/api`;
export const news = `${apiUrl}/web_api/api`;
export const category = `${apiUrl}/web_api/api`;
export const slider = `${apiUrl}/web_api/api`;
export const forms = `${apiUrl}/web_api/api`;
// export const integration = `${apiUrl}/gateway/api`;
// export const dashboard = `${apiUrl}/web_api/api`;
export const announcement = `${apiUrl}/web_api/api`;
export const publication = `${apiUrl}/web_api/api`;
export const chief = `${apiUrl}/web_api/api`;
export const guidline = `${apiUrl}/web_api/api`;
export const image = `${apiUrl}/`;

export {  Headers, HeadersFile, getImageUrl };
