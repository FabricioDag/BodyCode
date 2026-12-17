import { supabase } from "./infra/SupabaseClient";
import express from "express";
import routes from "./presentation/routes";
import cors from 'cors';

const app = express();

const trustProxyHops = Number(
    process.env.TRUST_PROXY_HOPS ?? '0'
);

app.set('trust proxy', trustProxyHops);

const privateCors = cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'PUT', 'POST', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
});

const publicCors = cors({
    origin: '*',
    methods: ['POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
});

app.use((req, res, next) => {
    if (req.path === '/api/shared-measurements') {
        return publicCors(req, res, next);
    }

    return privateCors(req, res, next);
});

app.use(express.json());

app.get("/health", (_req, res) => {
    res.status(200).json({
        status: "ok",
        message: "BodyCode API is running"
    });
});

// SUPABSASE ROUTES
app.get("/health/supabase", async (_req, res) => {
    try {
        const { error } = await supabase.auth.admin.listUsers({
            page: 1,
            perPage: 1
        });

        if (error) {
            throw error;
        }

        res.status(200).json({
            status: "ok",
            message: "Supabase connection established"
        });
    } catch (error) {
        console.error(error);

        res.status(503).json({
            status: "error",
            message: "Supabase connection failed"
        });
    }
});

app.use('/api', routes);

export default app;
