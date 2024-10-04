import type { Website } from '@/types/card';

export const mapIds = (idList: string[], linkObjList: Website[]) =>
  idList.flatMap((id) => linkObjList.find((item) => id === item.id) ?? []);
