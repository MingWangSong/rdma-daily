# 07 · RAMCloud：副本还在，如何恢复读服务？

[打开图文课](https://mingwangsong.github.io/rdma-daily/2026-11-29/) · [原文](https://www.scs.stanford.edu/~rumble/papers/ramcloud_sosp2011.pdf) · [资料与归档状态](papers/ramcloud/REFERENCES.md)

2026-11-29（北京时间），约 25 分钟。Stanford University：Diego Ongaro、Stephen M. Rumble、Ryan Stutsman、John Ousterhout、Mendel Rosenblum。ACM SOSP 2011，2011 年 10 月 23–26 日，经典回顾。

1. §3.1 图 3（PDF p4）：分散备份解决读盘瓶颈，但单恢复主节点的网络和回放 CPU 仍会饱和。
2. §§3.6–3.8 图 4（p6）：备份读段并按分区分组，恢复主节点拉取、按版本回放、重新复制，协调器按分区切换路由。
3. §4.3 图 9（p10）：约 35 GB / 1.6 s，60 个恢复主节点与备份资源同步扩展，每分区 600 MB。不是固定数据量的加速比、故障检测时间或 p99。
4. 无硬件练习：同为 500 MB，400 万条记录和 50 万条记录，哪一份先拆？图文课有答案。

上一课：[Tailwind](../2026-11-28/)。下一课：Pangu 的 RNIC 到 NVMe 正常 I/O 路径。
