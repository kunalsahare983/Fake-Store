import axios from 'axios';

const BASE_URL = 'https://fakestoreapi.com';

export const getProducts = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/products`);
    return response.data;
  } catch (error) {
    console.log('API ERROR:', error);
    return [];
  }
};

export const getCategoryProducts = async (
  category
) => {

  try {

    const response = await axios.get(
      `${BASE_URL}/products/category/${category}`
    );

    return response.data;

  } catch (error) {

    console.log('CATEGORY API ERROR:', error);

    return [];
  }
};