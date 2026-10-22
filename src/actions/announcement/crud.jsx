import axios from "axios";
import { announcement } from "../../api";

const apiUrl = announcement;

// export function addAnnouncement(data) {
//   return axios.post(`${apiUrl}/announcement`, data);
// }
// export function loadNews(pageLimit, page, search, order) {
//   return axios.get(
//     `${apiUrl}/event/list?limit=${pageLimit}&offset=${page}&search=${search}&ordering=${order}`
//   );
// }
export function loadAnnouncements(pageLimit, page, search, order) {
  return axios.get(
    `${apiUrl}/announcement/last/db?limit=${pageLimit}&offset=${page}&search=${search}&ordering=${order}`
  );
}