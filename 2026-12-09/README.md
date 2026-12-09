# 第 17 课｜远端读 4 KiB，ReFlex 的 21 µs 花在哪？

[打开图文导读](https://mingwangsong.github.io/rdma-daily/2026-12-09/) · 约 25 分钟

主论文：Ana Klimovic、Heiner Litz、Christos Kozyrakis（Stanford University）。[ReFlex: Remote Flash ≈ Local Flash](https://doi.org/10.1145/3037697.3037732)，ACM ASPLOS 2017（2017-04-04 发表，会期 04-08 至 04-12）。重点读 §3.1、§4.1–4.2、§5.1–5.3。

- 4 KB 随机读、QD1：本地 SPDK 平均/p95 为 78/90 µs，ReFlex TCP + IX client 为 99/113 µs，Linux client 为 117/135 µs。21 µs 是端到端均值之差，不是网络 RTT 或 RDMA 对照。
- [Table 2 作者版](https://mast.stanford.edu/pubs/reflex_remote_flash_local_flash/paper.pdf#page=8) · [ReFlex 作者仓库](https://github.com/stanford-mast/reflex)。ReFlex 作者版没有核实公开重分发许可，不在仓库镜像全文。
- HTML 同页嵌入 [BypassD Fig. 7](https://cgi.di.uoa.gr/~vkarakos/papers/asplos24_bypassd.pdf#page=10)（PDF 第 10 页，印刷页 44），作本地读的软件/设备时间拆分旁证。Sujay Yadalam、Chloe Alverti、Vasileios Karakostas、Jayneel Gandhi、Michael Swift，ASPLOS 2024，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，只裁取对应面板，实验不能与 ReFlex 比绝对数值。

[固定版本的服务器源码阅读片段](references/reflex/README.md)（BSD-3-Clause，保留源文件内其他声明）。
