import axios from "axios";

export const BACKEND_ENDPOINT = "https://qtify-backend.labs.crio.do";

const get = async (path) => {
  try {
    const res = await axios.get(`${BACKEND_ENDPOINT}${path}`);
    return res.data;
  } catch (e) {
    console.error(e);
    return [];
  }
};

export const fetchTopAlbums = () => get("/albums/top");
export const fetchNewAlbums = () => get("/albums/new");
export const fetchSongs = () => get("/songs");

export const fetchGenres = async () => {
  const data = await get("/genres");
  return data.data || []; // API returns { data: [...] }
};
