# 课件销售小红书内容生成器（标准 Vercel 版）

这是一个可以直接上传 GitHub、再用 Vercel 部署的网址版项目。

## 你要做什么

### 1）上传到 GitHub
- 解压这个项目包
- 新建一个 GitHub 仓库
- **进入项目文件夹里面**
- 把里面所有文件上传到仓库根目录

你上传成功后，GitHub 首页应该直接看到这些：
- `package.json`
- `src`
- `public`
- `README.md`
- `tsconfig.json`

### 2）去 Vercel 部署
- 登录 Vercel
- 点 `New Project`
- 选中这个 GitHub 仓库
- 直接点 `Deploy`

## 本地启动（可选）
如果你想先在电脑上看效果：

```bash
npm install
npm run dev
```

然后打开：

```text
http://localhost:3000
```

## 重要提醒
如果 Vercel 报错“找不到 app 或 pages 目录”，通常不是代码问题，而是你上传 GitHub 时多套了一层总文件夹。

正确方式是：
- 上传**项目文件夹里面的内容**
- 不是上传外层文件夹本身
