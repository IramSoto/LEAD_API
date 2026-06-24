import cors from "cors";
import express, { Application } from "express";
import helmet from "helmet";
import morgan from "morgan";

import { activitiesRouter } from "./routes/activities.routes";
import { authRouter } from "./routes/auth.routes";
import { leadsRouter } from "./routes/leads.routes";
import { webhooksRouter } from "./routes/webhooks.routes";
import { errorMiddleware } from "./middlewares/error.middleware";

export class Server {
  public readonly app: Application;
  private readonly port: number;

  private readonly authPath = "/api/auth";
  private readonly leadsPath = "/api/leads";
  private readonly webhooksPath = "/api/webhooks";

  constructor() {
    this.app = express();
    this.port = Number(process.env.PORT) || 3000;

    this.middlewares();
    this.routes();
    this.errorHandler();
  }

  private middlewares(): void {
    this.app.use(helmet());
    this.app.use(cors());
    this.app.use(morgan("dev"));
    this.app.use(express.json());
  }

  private routes(): void {
    this.app.get("/health", (_req, res) => {
      res.status(200).json({ status: "ok" });
    });

    this.app.use(this.authPath, authRouter);
    this.app.use(this.leadsPath, leadsRouter);
    this.app.use(`${this.leadsPath}/:leadId/activities`, activitiesRouter);
    this.app.use(this.webhooksPath, webhooksRouter);
  }

  private errorHandler(): void {
    this.app.use(errorMiddleware);
  }

  public listen(): void {
    this.app.listen(this.port, () => {
      console.log(`Server running on port ${this.port}`);
    });
  }
}
