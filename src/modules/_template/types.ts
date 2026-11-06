export interface Item {
  id: string;
  name: string;
  createdAt: string;
}

export type CreateItemInput = Pick<Item, 'name'>;
export type UpdateItemInput = Partial<CreateItemInput>;
