# RDMA 经典论文导读 10：NVMe-oF 远端块读

[打开图文课程](https://mingwangsong.github.io/rdma-daily/2026-12-02/) · 2026-12-02（北京时间），约 25 分钟。

Zvika Guz、Harry Li、Anahita Shayesteh、Vijay Balakrishnan，Samsung Semiconductor Inc. Memory Solution Lab，ACM SYSTOR 2017，5 月 22–24 日。本文是经典回顾。[正式论文](https://doi.org/10.1145/3078468.3078483) · [会议议程](https://www.systor.org/2017/program.html) · [作者报告](https://www.systor.org/2017/slides/NVMe-over-Fabrics_Performance_Characterization.pdf)。

- **阅读范围：**§2 图 1 排队与命令、§3 配置、§4.2 图 7/8 的正文，以及作者报告第 7–8、11–12、18 页相关部分。块读命令在目标端执行；NVMe/RDMA 目标用 RDMA WRITE 把读出的数据送回主机，再回复。
- **实验：**三块 PM1725、100GbE/RoCEv2。fio 4 KiB 随机直读。图 7a 一个作业一个请求在途，本地 83.5 µs、NVMe-oF 95.2 µs、iSCSI 145.8 µs，均是平均时间。图 7b/c 比较 480k/960k IOPS 下的 CDF，不用空载均值替代 p95。
- **资料归档：**自绘均值条图的数值来自论文 §4.2 图 7a 正文；论文与报告保留源链接，未确认整份 PDF 可公开再分发；未核实配套实验代码。后续对比用同一请求速率的尾延迟与实际完成率，不把 iSCSI 当成 NVMe/TCP。
