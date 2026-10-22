import axios from "axios";
import { publication } from "../../api";

const apiUrl = publication;

export function loadPublications(pageLimit, page, search, order) {
  return axios.get(
    `${apiUrl}/publication/last?limit=${pageLimit}&offset=${page}&search=${search}&ordering=${order}`
  );
}