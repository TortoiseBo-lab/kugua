import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("请输入有效的邮箱地址"),
  password: z.string().min(1, "请输入密码"),
});

export const registerSchema = z
  .object({
    name: z.string().min(2, "姓名至少2个字符"),
    email: z.string().email("请输入有效的邮箱地址"),
    password: z.string().min(6, "密码至少6个字符"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "两次密码输入不一致",
    path: ["confirmPassword"],
  });

export const articleSchema = z.object({
  title: z.string().min(1, "标题不能为空"),
  slug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9-]+$/, "slug 只能包含小写字母、数字和连字符"),
  content: z.string().min(1, "内容不能为空"),
  coverImage: z.string().optional().or(z.literal("")),
  excerpt: z.string().optional(),
  published: z.boolean().default(false),
});

export const videoSchema = z.object({
  title: z.string().min(1, "标题不能为空"),
  description: z.string().optional(),
  fileUrl: z.string().min(1, "请上传视频文件"),
  thumbnail: z.string().optional(),
  published: z.boolean().default(false),
  sortOrder: z.number().int().default(0),
});

export const materialSchema = z.object({
  title: z.string().min(1, "标题不能为空"),
  description: z.string().optional(),
  fileUrl: z.string().min(1, "请上传文件"),
  fileSize: z.number().int().optional(),
  fileType: z.string().optional(),
  published: z.boolean().default(false),
});

export const createUserSchema = z.object({
  name: z.string().min(2, "姓名至少2个字符"),
  email: z.string().email("请输入有效的邮箱地址"),
  password: z.string().min(6, "密码至少6个字符"),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ArticleInput = z.infer<typeof articleSchema>;
export type VideoInput = z.infer<typeof videoSchema>;
export type MaterialInput = z.infer<typeof materialSchema>;
export type CreateUserInput = z.infer<typeof createUserSchema>;
