import { Router, Request, Response, NextFunction } from 'express';
import addressService from '../services/addressService';
import logger from '../utils/logger';
import { AppError } from '../middleware/errorHandler';

const router = Router();

router.get('/search/:query', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { query } = req.params;
    
    // Decode URI component to handle special characters
    let decodedQuery: string;
    try {
      decodedQuery = decodeURIComponent(query);
    } catch (error) {
      const err: AppError = new Error('Invalid query encoding');
      err.statusCode = 400;
      return next(err);
    }

    // Validate query
    if (typeof decodedQuery !== 'string' || decodedQuery.trim().length === 0) {
      const err: AppError = new Error('Query parameter is required');
      err.statusCode = 400;
      return next(err);
    }

    logger.info(`Search request received: "${decodedQuery}"`, {
      ip: req.ip,
      userAgent: req.get('user-agent')
    });

    const results = addressService.search(decodedQuery);

    res.json(results);
  } catch (error) {
    next(error);
  }
});

// Health check endpoint
router.get('/health', (req: Request, res: Response) => {
  const stats = addressService.getStats();
  res.json({
    status: 'ok',
    ...stats
  });
});

export default router;
