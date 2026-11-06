import { API_BASE_PATH } from './constants';
import type { CreateItemInput, Item, UpdateItemInput } from './types';

/** Kontrak minimal client HTTP yang disediakan oleh aplikasi. */
export interface HttpClient {
  get<T>(path: string): Promise<T>;
  post<T>(path: string, body: unknown): Promise<T>;
  patch<T>(path: string, body: unknown): Promise<T>;
  delete(path: string): Promise<void>;
}

/** Membuat service untuk modul items dengan client HTTP aplikasi. */
export function createItemsService(http: HttpClient) {
  return {
    list: () => http.get<Item[]>(API_BASE_PATH),
    getById: (id: Item['id']) => http.get<Item>(`${API_BASE_PATH}/${id}`),
    create: (input: CreateItemInput) => http.post<Item>(API_BASE_PATH, input),
    update: (id: Item['id'], input: UpdateItemInput) =>
      http.patch<Item>(`${API_BASE_PATH}/${id}`, input),
    remove: (id: Item['id']) => http.delete(`${API_BASE_PATH}/${id}`),
  };
}
