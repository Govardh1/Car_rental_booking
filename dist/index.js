import express from "express";
const app = express();
import v1Router from "./routes/index.js";
app.use(express.json());
app.use("/api/v1", v1Router);
app.use("/", (req, res) => {
    res.json({
        msg: "ep cheking "
    });
});
app.listen(process.env.PORT || 3000, () => {
    console.log(`Your Backend is listning @ ${process.env.PORT || 3000}`);
});
//# sourceMappingURL=index.js.map