const { z } = require('zod');

// Schema de criação de consulta (usado no POST /consultas)
const createConsultaSchema = z.object({
  id: z
    .number({ message: 'O id deve ser um número.' })
    .int({ message: 'O id deve ser um número inteiro.' })
    .positive({ message: 'O id deve ser um número positivo.' }),
  paciente: z
    .string({ message: 'O paciente deve ser um texto.' })
    .min(3, { message: 'O nome do paciente deve ter no mínimo 3 caracteres.' }),
  medico: z
    .string({ message: 'O médico deve ser um texto.' })
    .min(3, { message: 'O nome do médico deve ter no mínimo 3 caracteres.' }),
  especialidade: z
    .string({ message: 'A especialidade deve ser um texto.' })
    .min(3, { message: 'A especialidade deve ter no mínimo 3 caracteres.' }),
});

// Schema do parâmetro de URL :id (usado no GET /consultas/:id)
const consultaIdParamSchema = z.object({
  id: z
    .string()
    .refine((value) => !Number.isNaN(Number(value)), {
      message: 'O id informado na URL deve ser um número válido.',
    })
    .transform((value) => Number(value)),
});

module.exports = {
  createConsultaSchema,
  consultaIdParamSchema,
};
