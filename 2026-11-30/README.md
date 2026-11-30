# 08 · Pangu：网卡搬完了，为什么还要复制一次？

2026-11-30（北京时间）· RDMA 经典论文导读 · 25 分钟

[打开 HTML 课程](https://mingwangsong.github.io/rdma-daily/2026-11-30/) · [原文与资料来源](papers/pangu/REFERENCES.md)

带读 Gao 等（南京大学、阿里巴巴集团）发表于 USENIX NSDI 2021 的 *When Cloud Storage Meets RDMA*。跟一条写请求从 RDMA 网卡到 NVMe，数清图 4 的 4048 B 数据、4 B CRC 与 44 B 间隔，再用图 7(a) 区分主存带宽与业务吞吐。附一道纸上偏移和缓冲区生命周期练习。
