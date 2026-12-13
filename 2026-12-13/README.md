# 第 21 课｜RDMA 少敲门铃，和少写完成通知，是一回事吗？

25 分钟。读 Kalia 等人的 ATC 2016 §2.2、§3.1–3.2、§5.2–5.2.1，分清 doorbell batching、选择性成功 CQE 与业务确认。Fig. 11(b) 中，CX3 单核 60 byte UD SEND 只加批量从 12.4 降到 9.9 Mops/s，再加到 2 QP 升到 19.6。这不是 4 KiB RC READ 或 p99 的证据。

[图文导读](https://mingwangsong.github.io/rdma-daily/2026-12-13/) · [正式论文](https://www.usenix.org/conference/atc16/technical-sessions/presentation/kalia) · [图源与资料](references/README.md)
