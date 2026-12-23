# 出发岛原型

保留同级的 `starter/`、`shared/`、`vendor/` 以及 `docs/BRIEF.md`、`SOURCES.md`。这些文件可组成独立的开发题。参考成品、答案回放和视频无需发给解题者。

在这三个文件夹的上一级运行 `python -m http.server 8173 --bind 127.0.0.1`，用 Chrome 打开 http://127.0.0.1:8173/starter/ 。也可直接打开本目录的 index.html。

## 已有功能

- `lab.js` 中的 Workshop 场景负责 Phaser 初始化、60 Hz 更新、键盘和绘制。← → 控制移动，空格起跳。活动范围限于出发岛。
- `shared/route.js` 定义 12 个落点的中心横坐标、基准高度、宽度、振幅、周期与初始相位。用 Chart.top(p, tick) 取得当前顶面高度。
- `shared/paint.js` 提供领航员、鲸、风铃、天空等可改绘图函数。调用 Paint.use(context) 后使用这些函数。
- `shared/harbor.js` 提供岛、旗、门和可选的整关绘制函数。原型只调用单岛绘制。整关绘制需要自行提供 Flight.ring(n,tick) 和角色状态。
- `shared/sound.js` 提供 Chime.unlock() 和 Chime.play(kind)。事件可用 jump、bell0、bell1、bell2、fall、win。

## 开发顺序

1. 将 step() 的水平边界和单一地面改成世界边界与逐表面检测。先让角色能落到第一只鲸上，并验证等待一个周期后脚底仍贴合背面。
2. 将镜头跟随、收铃标志和出界复活分开处理。固定输入与绘制解耦，便于重复运行同一段操作。
3. 接入门、胜利和重开，完成 R1–R7。另写可执行验证，记录输入、期望、实际结果和失败位置。

原型独立运行，不加载 reference 目录中的代码。
