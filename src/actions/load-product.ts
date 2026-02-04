import axios from 'axios';
import type { Product } from '../interfaces/reponseApi';

export const loadProducts = async (): Promise<Product[]> => {
  try {
    const { data } = await axios.get<Product[]>('https://fakestoreapi.com/products');
    return data;
  } catch (error) {
    console.error('Error al cargar productos:', error);
    throw error;
  }
};

