
import type {
    Request,
    Response,
    NextFunction
} from 'express';

import { supabase } from '../../infra/SupabaseClient';

export async function authMiddleware(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {
    const authorization = req.headers.authorization;

    if (!authorization?.startsWith('Bearer ')) {
        res.status(401).json({
            message: 'Authentication required.'
        });
        return;
    }

    const token = authorization.slice(7);

    try {
        const { data, error } = await supabase.auth.getUser(token);

        if (error || !data.user) {
            res.status(401).json({
                message: 'Invalid or expired token.'
            });
            return;
        }

        res.locals.userId = data.user.id;

        next();
    } catch (error) {
        console.error('Authentication service error:', error);

        res.status(503).json({
            message: 'Authentication service unavailable.'
        });
    }
}
