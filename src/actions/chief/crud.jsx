import axios from "axios";
import { chief } from "../../api";

const apiUrl = chief;

// export function addAnnouncement(data) {
//   return axios.post(`${apiUrl}/announcement`, data);
// }
// export function loadNews(pageLimit, page, search, order) {
//   return axios.get(
//     `${apiUrl}/event/list?limit=${pageLimit}&offset=${page}&search=${search}&ordering=${order}`
//   );
// }
export function loadChiefs(pageLimit, page, search, order) {
  return axios.get(
    `${apiUrl}/chief/last?limit=${pageLimit}&offset=${page}&search=${search}&ordering=${order}`
  );
}