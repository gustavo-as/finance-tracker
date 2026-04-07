import { z } from "zod"
import * as authService from "./auth.service.js"

const registerSchema = z.object({
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "Password deve ter pelo menos 6 caracteres"),
})

const loginSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(1, "Password é obrigatória"),
})

export async function register(req, res) {
  try {
    // valida os dados que vieram no corpo da requisição
    const data = registerSchema.parse(req.body)

    const result = await authService.register(data)

    return res.status(201).json(result)
  } catch (error) {
    // erro de validação do Zod
    if (error.name === "ZodError") {
      return res.status(400).json({ errors: error.errors })
    }

    // erro de negócio (ex: email já existe)
    return res.status(400).json({ error: error.message })
  }
}

export async function login(req, res) {
  try {
    const data = loginSchema.parse(req.body)

    const result = await authService.login(data)

    return res.status(200).json(result)
  } catch (error) {
    if (error.name === "ZodError") {
      return res.status(400).json({ errors: error.errors })
    }

    return res.status(401).json({ error: error.message })
  }
}