import { 
  collection, 
  getDocs, 
  addDoc, 
  deleteDoc, 
  doc, 
  updateDoc, 
  query, 
  orderBy, 
  serverTimestamp,
  where
} from 'firebase/firestore';
import { db } from './firebase';
import { Product } from '../types';

export const ProductService = {
  async getProducts() {
    const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
  },

  async addProduct(product: Omit<Product, 'id'>) {
    return await addDoc(collection(db, 'products'), {
      ...product,
      createdAt: serverTimestamp()
    });
  },

  async removeProduct(productId: string) {
    await deleteDoc(doc(db, 'products', productId));
  },

  async updateProduct(productId: string, data: Partial<Omit<Product, 'id'>>) {
    await updateDoc(doc(db, 'products', productId), data);
  },

  async seedFromMock(products: any[]) {
    const current = await ProductService.getProducts();
    if (current.length === 0) {
      for (const p of products) {
        const { id, ...rest } = p;
        await ProductService.addProduct(rest);
      }
    }
  }
};

export const OrderService = {
  async getAllOrders() {
    const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  async updateOrderStatus(orderId: string, status: string) {
    await updateDoc(doc(db, 'orders', orderId), { status });
  },

  async getUserOrders(userId: string) {
    const q = query(
      collection(db, 'orders'), 
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }
};

export const DiscountService = {
  async getDiscounts() {
    const snapshot = await getDocs(collection(db, 'discounts'));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  async addDiscount(code: string, percentage: number) {
    return await addDoc(collection(db, 'discounts'), {
      code: code.toUpperCase(),
      percentage,
      active: true,
      createdAt: serverTimestamp()
    });
  },

  async removeDiscount(id: string) {
    await deleteDoc(doc(db, 'discounts', id));
  }
};
