import axios from 'axios';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com/';

export const searchMovies = async (query) => {
  try {
    const response = await axios.get(`${BASE_URL}?apikey=${API_KEY}&s=${query}`);
    if (response.data.Response === 'True') {
      return response.data.Search;
    } else {
      throw new Error(response.data.Error);
    }
  } catch (error) {
    throw error;
  }
};

export const getMovieDetails = async (id) => {
  try {
    const response = await axios.get(`${BASE_URL}?apikey=${API_KEY}&i=${id}&plot=full`);
    if (response.data.Response === 'True') {
      return response.data;
    } else {
      throw new Error(response.data.Error);
    }
  } catch (error) {
    throw error;
  }
};
