import comments from "./routes/comments.routes.ts";
import posts from "./routes/posts.routes.ts";
import users from "./routes/users.routes.ts";
import express from "express";
import { handleError, unknownRoute } from "./middleware/errors.ts";

const app = express();
app.use(express.json({ limit: "1mb" }));
app.use(users);
app.use(posts);
app.use(comments);
app.use(unknownRoute);
app.use(handleError);
app.listen(Number(process.env.PORT ?? 3001));
