import { Request, Response } from 'express';
import prisma from '../prisma';

export const getSettings = async (req: Request, res: Response): Promise<void> => {
  try {
    const settings = await prisma.siteSetting.findMany();
    // Converter o array em um objeto chave-valor para facilitar no frontend
    const settingsObj = settings.reduce((acc: Record<string, string>, setting) => {
      acc[setting.key] = setting.value;
      return acc;
    }, {});
    
    res.json(settingsObj);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar configurações' });
  }
};

export const updateSettings = async (req: Request, res: Response): Promise<void> => {
  try {
    const settings = req.body; // Espera-se um objeto { "telefone": "123", "email": "..." }

    // Utiliza transaction para atualizar múltiplas chaves de forma atômica
    const updates = Object.keys(settings).map(key => {
      return prisma.siteSetting.upsert({
        where: { key },
        update: { value: settings[key] },
        create: { key, value: settings[key] }
      });
    });

    await prisma.$transaction(updates);

    res.json({ message: 'Configurações atualizadas com sucesso' });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao atualizar configurações' });
  }
};
