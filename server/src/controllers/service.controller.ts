import { Request, Response } from 'express';
import prisma from '../prisma';

export const getServices = async (req: Request, res: Response): Promise<void> => {
  try {
    const services = await prisma.service.findMany({
      orderBy: { order: 'asc' }
    });
    res.json(services);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar serviços' });
  }
};

export const getServiceBySlug = async (req: Request, res: Response): Promise<void> => {
  try {
    const service = await prisma.service.findUnique({
      where: { slug: req.params.slug as string }
    });
    if (!service) {
      res.status(404).json({ error: 'Serviço não encontrado' });
      return;
    }
    res.json(service);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar serviço' });
  }
};

export const createService = async (req: Request, res: Response): Promise<void> => {
  try {
    const service = await prisma.service.create({
      data: req.body
    });
    res.status(201).json(service);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao criar serviço' });
  }
};

export const updateService = async (req: Request, res: Response): Promise<void> => {
  try {
    const service = await prisma.service.update({
      where: { id: req.params.id as string },
      data: req.body
    });
    res.json(service);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao atualizar serviço' });
  }
};

export const deleteService = async (req: Request, res: Response): Promise<void> => {
  try {
    await prisma.service.delete({
      where: { id: req.params.id as string }
    });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Erro ao deletar serviço' });
  }
};
