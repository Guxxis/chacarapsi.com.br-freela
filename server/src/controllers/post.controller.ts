import { Request, Response } from 'express';
import prisma from '../prisma';

export const getPosts = async (req: Request, res: Response): Promise<void> => {
  try {
    const posts = await prisma.post.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar posts' });
  }
};

export const getPostBySlug = async (req: Request, res: Response): Promise<void> => {
  try {
    const post = await prisma.post.findUnique({
      where: { slug: req.params.slug as string }
    });
    if (!post) {
      res.status(404).json({ error: 'Post não encontrado' });
      return;
    }
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar post' });
  }
};

export const createPost = async (req: Request, res: Response): Promise<void> => {
  try {
    const post = await prisma.post.create({
      data: req.body
    });
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao criar post' });
  }
};

export const updatePost = async (req: Request, res: Response): Promise<void> => {
  try {
    const post = await prisma.post.update({
      where: { id: req.params.id as string },
      data: req.body
    });
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao atualizar post' });
  }
};

export const deletePost = async (req: Request, res: Response): Promise<void> => {
  try {
    await prisma.post.delete({
      where: { id: req.params.id as string }
    });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Erro ao deletar post' });
  }
};
