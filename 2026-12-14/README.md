# 第 22 课｜RDMA 完成后，要一直轮询，还是等事件唤醒？

25 分钟读 Zhang 等人的 KBNets 2017 §3.1 和 Fig. 3。用一个 4 KiB 缓存读例子分清网卡写 CQE、线程被通知以及软件实际取到完成。原图比较一条 WRITE 流的 CPU 占用，不给出小读 p99。

[图文导读](https://mingwangsong.github.io/rdma-daily/2026-12-14/) · [正式论文](https://doi.org/10.1145/3098583.3098591) · [图源](references/README.md)
