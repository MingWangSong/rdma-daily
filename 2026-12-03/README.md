# 第 11 课｜Mercury：RPC 传句柄，谁来搬数据？

[打开图文课程](https://mingwangsong.github.io/rdma-daily/2026-12-03/) · 约 25 分钟

IEEE CLUSTER 2013，2013-09-23 至 09-27。作者单位：The HDF Group、Argonne National Laboratory、Queen’s University。

- §III-D 图 3：客户端经 RPC 发句柄，Worker 发起 GET 拉取写入参数，或 PUT 推送大结果。
- §IV-A：槽位在传输和下游消费都完成后才可复用。
- §IV-B/C 表 I：512 MB，QDR 4× InfiniBand / MVAPICH2 1.8.1；不流水 1380.83 MB/s，4096 kB 2730.54 MB/s，64 kB 948.44 MB/s。双边 MPI 模拟单边接口，不是原生 verbs 或持久化性能答卷。
- 练习：应用超时、传输结束、缓冲区复用分别由哪个事件确定？

[IEEE DOI](https://doi.org/10.1109/CLUSTER.2013.6702617) · [作者原文](https://www.queensu.ca/academia/afsahi/pprl/papers/Cluster-2013.pdf) · [取消与超时指南](https://mercury-hpc.github.io/user/cancel/) · [现代上游代码](https://github.com/mercury-hpc/mercury)

论文为 IEEE 标识版本，未确认允许整篇公开再分发；图 3 链到 PDF 第 4 页，表 I 三行数据独立重绘。未找到可核实的 2013 实验代码版本或会议报告。


[本期随附的现代 Bulk API 参考快照](refs/mercury-v2.4.0/README.md)（BSD-3-Clause）。
