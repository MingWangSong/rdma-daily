# 第 19 课｜同样是一次 I/O，为什么写要扣更多额度？

[阅读图文导读](https://mingwangsong.github.io/rdma-daily/2026-12-11/)

- ReFlex §3.2、§4.3、§5.4，重点为 Fig. 5(a,b)：权重从设备尾延迟测量得来；先判断配额能否承诺，再决定 I/O 何时提交。
- 同页对照：一条设备预算、四组租户，区分读 p95 与 IOPS 的取舍。
- 内嵌 BypassD Fig. 11（CC BY 4.0）：本地 SSD 读负载上升时，平均延迟差距收窄。不是 ReFlex、RDMA 或 p95 实验。
- [原文、实现、图源及归档范围](references/README.md)
