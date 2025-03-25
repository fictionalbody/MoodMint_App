import {
  CreateThoughtDto,
  PaginatedQueryDto,
  UpdateThoughtDto,
} from "@/generated-base-api/data-contracts";

import { baseAPI } from "@/core/api";

export const thoughtsApi = {
  createThought: async (thought: CreateThoughtDto) =>
    (await baseAPI.createThought(thought)).data,
  getAllThought: async (params?: PaginatedQueryDto) =>
    (await baseAPI.getAllThoughts(params)).data,
  getThoughtById: async (id: string) => (await baseAPI.getThoughtById(id)).data,
  updThought: async (id: string, thought: UpdateThoughtDto) =>
    (await baseAPI.updThought(id, thought)).data,
};
