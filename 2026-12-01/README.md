# 09 · Lustre autoIO：用了 RDMA，还要不要页缓存？

2026-12-01（北京时间）· RDMA 经典论文导读 · 25 分钟

[打开 HTML 课程](https://mingwangsong.github.io/rdma-daily/2026-12-01/) · [原文、实验与归档说明](papers/lustre-autoio/REFERENCES.md)

导读 FAST ’24 论文的 §3.1 和图 4。从一条写入路径区分客户端页缓存、网络传输和文件持久化，再对照同一 Lustre 集群的两种模式，解释大小、范围锁和缓存复用如何改变选择。
