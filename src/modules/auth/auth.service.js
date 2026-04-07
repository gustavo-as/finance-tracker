import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import prisma from "../../config/database.js"

export async function register(data) {
  // Verifica se o email já existe
  const existingUser = await prisma.user.findUnique({
    where: { email: data.email },
  })

  if (existingUser) {
    throw new Error("Email já está em uso")
  }

  // Criptografa a senha — o número 10 é o "salt rounds"
  // quanto maior, mais seguro e mais lento. 10 é o padrão recomendado
  const passwordHash = await bcrypt.hash(data.password, 10)

  // Cria o utilizador no banco
  const user = await prisma.user.create({
    data: {
      email: data.email,
      name: data.name,
      passwordHash,
    },
  })

  // Gera o token JWT
  const token = jwt.sign(
    { userId: user.id, plan: user.plan },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  )

  // Devolve os dados sem expor o passwordHash
  return {
    token,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      plan: user.plan,
    },
  }
}

export async function login(data) {
  // Procura o utilizador pelo email
  const user = await prisma.user.findUnique({
    where: { email: data.email },
  })

  if (!user) {
    throw new Error("Credenciais inválidas")
  }

  // 2. compara a senha enviada com o hash guardado no banco
  const passwordMatch = await bcrypt.compare(data.password, user.passwordHash)

  if (!passwordMatch) {
    throw new Error("Credenciais inválidas")
  }

  // Gera o token JWT
  const token = jwt.sign(
    { userId: user.id, plan: user.plan },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  )

  return {
    token,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      plan: user.plan,
    },
  }
}