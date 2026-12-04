# 第 12 课｜NFS 读文件，为什么会发 RDMA WRITE？

[打开图文课程](https://mingwangsong.github.io/rdma-daily/2026-12-04/) · 约 25 分钟

Callaghan、Lingutla-Raj、Chiu、Staubach、Asad（Sun Microsystems），ACM SIGCOMM 2003 NICELI 工作坊，2003-08-27。历史原型不是现代协议。

- 论文图 10：2003 年原型的 NFS READ 大结果由客户端在 Reply 后发 RDMA READ 拉取，再发 Done。
- RFC 8267：NFSv4 有匹配的非空 Write chunk 时，服务端以 RDMA WRITE 推结果，按序发 Reply。NFS WRITE 大参数可由服务端 RDMA READ 拉取。
- 图 15–16：热 1 GB 文件顺序读，256 KB，TCP 4 个预读 60 MB/s，RDMA 8 个预读 102 MB/s。不同网卡和预读深度，非现代受控 A/B。
- 练习：两个 64 KiB 段承载 68 KiB READ，区分实际使用 64 + 4 KiB 和预留容量。

[工作坊原文](https://conferences.sigcomm.org/sigcomm/2003/workshop/niceli/papers/nfsrdma-paper.pdf) · [作者报告](https://conferences.sigcomm.org/sigcomm/2003/workshop/niceli/presentations/nfsrdma-slides.pdf) · [官方议程](https://conferences.sigcomm.org/sigcomm/2003/workshop/niceli/niceliprogram.html) · [RFC 8267](https://www.rfc-editor.org/rfc/rfc8267.html) · [RFC 8166](https://www.rfc-editor.org/rfc/rfc8166.html) · [Linux v6.12 Write chunk 编码](https://github.com/torvalds/linux/blob/v6.12/net/sunrpc/xprtrdma/svc_rdma_sendto.c#L397-L450)

历史论文和报告仅链接；未确认公开再分发许可。Linux 代码不是当年的 Solaris 原型。

