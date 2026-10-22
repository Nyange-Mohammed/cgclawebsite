

import axios from "axios";
import { news } from "../../api";

const apiUrl = news;

// export function addAnnouncement(data) {
//   return axios.post(`${apiUrl}/announcement`, data);
// }
// export function loadNews(pageLimit, page, search, order) {
//   return axios.get(
//     `${apiUrl}/event/list?limit=${pageLimit}&offset=${page}&search=${search}&ordering=${order}`
//   );
// }
export function loadNews(pageLimit, page, search, order) {
  return axios.get(
    `${apiUrl}/event/last?limit=${pageLimit}&offset=${page}&search=${search}&ordering=${order}`
  );
}

export function loadEventDetail(id) {
  return axios.get(`${apiUrl}/event/detail/${id}`);
}