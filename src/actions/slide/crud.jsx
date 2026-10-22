

import axios from "axios";
import { slider } from "../../api";

const apiUrl = slider;

// export function addAnnouncement(data) {
//   return axios.post(`${apiUrl}/announcement`, data);
// }
// export function loadNews(pageLimit, page, search, order) {
//   return axios.get(
//     `${apiUrl}/event/list?limit=${pageLimit}&offset=${page}&search=${search}&ordering=${order}`
//   );
// }
export function loadSliders(pageLimit, page, search, order) {
  return axios.get(
    `${apiUrl}/slider/last/db?limit=${pageLimit}&offset=${page}&search=${search}&ordering=${order}`
  );
}