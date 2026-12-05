# 第 13 课｜还有 NFS 槽位，为什么发不出下一条 READ？

2026-12-05 · 23 分钟 · 经典回顾：*NFS over RDMA*，Sun Microsystems，ACM SIGCOMM NICELI Workshop（2003-08-27）。

[阅读课程](https://mingwangsong.github.io/rdma-daily/2026-12-05/) · [上一课](../2026-12-04/)

- [论文 §9.4](https://conferences.sigcomm.org/sigcomm/2003/workshop/niceli/papers/nfsrdma-paper.pdf#page=12)与[作者 Slide 14](https://conferences.sigcomm.org/sigcomm/2003/workshop/niceli/presentations/nfsrdma-slides.pdf#page=14)：预提交接收缓冲区和连接管理。
- [RFC 8166 §3.3.1](https://www.rfc-editor.org/rfc/rfc8166.html#section-3.3.1)：对单连接，在途 RPC 的上限是请求额与授予额的较小值。
- [RFC 8267 §6.7.2](https://www.rfc-editor.org/rfc/rfc8267.html#section-6.7.2)：为探测留一个 transport credit。
- [RFC 8881 §2.10.3.1](https://www.rfc-editor.org/rfc/rfc8881.html#section-2.10.3.1)：同一 channel 同时关联 RDMA 与非 RDMA 连接时，给另一传输留 slot，不是给 RDMA 加额度。
- [图 16](https://conferences.sigcomm.org/sigcomm/2003/workshop/niceli/papers/nfsrdma-paper.pdf#page=10)：256 KB、8 次预读、历史 RDMA 路径 102 MB/s；不是 slot/credit 对照。原 PDF 和幻灯片依原文版权提示仅链接，不公开镜像。

练习：分别判断 4 slots / 8 credits（4 条 READ 在途）与 16 slots / 8 credits（8 条在途）的阻塞点。下一课看断线后的 RPC 重传与 NFS 操作重放。

