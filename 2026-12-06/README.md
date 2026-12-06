# 第 14 课｜回复丢了，NFS 会重做操作吗？

2026-12-06 · 约 24 分钟 · 经典回顾：*NFS over RDMA*，Sun Microsystems，ACM SIGCOMM NICELI Workshop（2003-08-27）。

[阅读课程](https://mingwangsong.github.io/rdma-daily/2026-12-06/) · [上一课](../2026-12-05/)

- [论文 §4.3.1 / 图 10](https://conferences.sigcomm.org/sigcomm/2003/workshop/niceli/papers/nfsrdma-paper.pdf#page=6)：旧原型的 Done、缓冲区释放，与重连后重传。
- [RFC 8881 §2.10.6.1.3](https://www.rfc-editor.org/rfc/rfc8881.html#section-2.10.6.1.3) 与 [§2.10.6.2](https://www.rfc-editor.org/rfc/rfc8881.html#section-2.10.6.2)：会话仍在，同一 slot 和序号重放已缓存的 REMOVE 回复；递增序号是新请求。若重放需要 RDMA，使用最新请求提供的内存句柄。
- [论文图 17](https://conferences.sigcomm.org/sigcomm/2003/workshop/niceli/papers/nfsrdma-paper.pdf#page=11)：相近吞吐下比较 CPU，不是断线重放实验。论文和作者报告以原文链接提供，不公开镜像。
- [Linux v6.12 服务端上限](https://github.com/torvalds/linux/blob/v6.12/fs/nfsd/nfs4state.c#L3517-L3544)：可缓存回复上限与 RDMA inline 大小是两回事。

练习：删除后回复丢失，比较同序号重传和递增序号的新操作。下节看 WRITE、COMMIT 与持久化。
