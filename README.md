# 电商+物流 综合平台（Monorepo）

这是仓库根目录。脚手架包含 backend（Node.js + Express + Socket.IO + MongoDB）、web（React + TypeScript）和 mobile（React Native 占位）。

快速启动（示例）：

```bash
# 启动数据库
docker-compose up -d

# 后端
cd backend
npm install
npm run seed   # 创建默认管理员账号 admin@example.com / password
npm run dev

# 前端
cd ../web
npm install
npm start
```

移动端请使用 `expo start` 在 `mobile` 目录执行。

