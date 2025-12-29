import http from "http";
import morgan from "morgan";
class newExpress {
  constructor() {
    this.stack = [];
  }
  use(fn) {
    if (typeof fn === "function") {
      this.stack.push({ path: "/", handler: fn });
    }
  }
  get(path, handler) {
    this.stack.push({ path, handler, method: "GET" });
  }
  post(path, handler) {
    this.stack.push({ path, handler, method: "POST" });
  }
  handler(req, res) {
    let index = 0;
    const stack = this.stack;
    const next = () => {
      if (index >= stack.length) {
        res.end("404 - Not found");
        return;
      }
      const layer = stack[index++];
      const pathMatch = req.url.startsWith(layer.path);
      const methodMatch = layer.method ? layer.method == req.method : true;
      if (pathMatch && methodMatch) {
        layer.handler(req, res, next);
      } else {
        next();
      }
    };
    next();
  }
  listen(port) {
    const server = http.createServer((req, res) => this.handler(req, res));
    server.listen(port);
  }
}
const app = new newExpress();
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.end("HEllo");
});
app.post("/submit", (req, res) => {
  res.end("Thank you for sumbiting");
});
app.listen(3000);
