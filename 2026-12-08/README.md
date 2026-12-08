# 第 16 课｜一次 NFS READ，到底读到了哪一层？

2026-12-08 · 约 22 分钟 · *NFS over RDMA*，Brent Callaghan 等（Sun Microsystems），ACM SIGCOMM NICELI Workshop，2003-08-27。

[图文导读](https://mingwangsong.github.io/rdma-daily/2026-12-08/) · [上一课](../2026-12-07/)

- [论文 §7.3、图 15–16（PDF 第 10 页）](https://conferences.sigcomm.org/sigcomm/2003/workshop/niceli/papers/nfsrdma-paper.pdf#page=10)：102 MB/s 是预热服务端后的顺序读，不是后端盘速。正文内联图 16 并支持同页放大；仅引用讲解所需图幅，未镜像完整 PDF。
- [RFC 8267 §6.4.1](https://www.rfc-editor.org/rfc/rfc8267.html#section-6.4.1)：NFS READ 的现代 Write chunk 路径与应用数据来源是两个维度。
- 小实验：把实际完成的应用读、每个 mount 的 READ RPC 与真实后端读取分开采样；控制客户端与服务端缓存状态。后端还有 Worker cache 时再区分 UFS。
- 下一课：ReFlex 的 4 KiB 读延迟，区分远端单次成本与并发吞吐。
