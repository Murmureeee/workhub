import { z } from "zod"

export const CreateProjectSchema = z.object({
  name: z.string().trim().min(2, '项目名称至少 2 个字符').max(50, '项目名称最多 50 个字符'),
  key: z.string().trim().toUpperCase().regex(/^[A-Z]{2,10}$/),
  ownerId: z.string().trim().min(1),
})

export type CreateProjectDto = z.output<typeof CreateProjectSchema>

export interface Project {
  id: string
  name: string
  key: string
  ownerId: string
}