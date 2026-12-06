# 第 15 课｜NFS WRITE 成功，数据就落稳了吗？

2026-12-07 · 约 24 分钟 · 经典回顾：*NFS over RDMA*，Sun Microsystems，ACM SIGCOMM NICELI Workshop（2003-08-27）。

[阅读课程](https://mingwangsong.github.io/rdma-daily/2026-12-07/) · [上一课](../2026-12-06/)

- [图 10 上半部分](https://conferences.sigcomm.org/sigcomm/2003/workshop/niceli/papers/nfsrdma-paper.pdf#page=6)：NFS WRITE 参数可以由服务端通过 RDMA READ 拉取；有效 Reply 后能结束本次远程内存暴露，不等于可以丢掉重传副本。
- [RFC 8881 WRITE](https://www.rfc-editor.org/rfc/rfc8881.html#section-18.32.3) 与 [COMMIT](https://www.rfc-editor.org/rfc/rfc8881.html#section-18.3.3)：看实际 committed、范围与 verifier。COMMIT 成功但 verifier 改变时，需要重发未提交的数据。
- [图 18 / §7.4](https://conferences.sigcomm.org/sigcomm/2003/workshop/niceli/papers/nfsrdma-paper.pdf#page=11)：历史读 CPU 结果不能外推为写或持久化证据。论文和报告仅通过原文链接提供。

练习：两段数据分别收到 FILE_SYNC4 和 UNSTABLE4，COMMIT 后 verifier 改变，哪一段要重发？下一课区分缓存命中与实际 NFS READ。
