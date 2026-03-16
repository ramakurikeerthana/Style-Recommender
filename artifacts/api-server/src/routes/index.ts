import { Router, type IRouter } from "express";
import healthRouter from "./health";
import productsRouter from "./products";
import profileRouter from "./profile";
import cartRouter from "./cart";
import ordersRouter from "./orders";
import reviewsRouter from "./reviews";
import recommendationsRouter from "./recommendations";

const router: IRouter = Router();

router.use(healthRouter);
router.use(productsRouter);
router.use(profileRouter);
router.use(cartRouter);
router.use(ordersRouter);
router.use(reviewsRouter);
router.use(recommendationsRouter);

export default router;
