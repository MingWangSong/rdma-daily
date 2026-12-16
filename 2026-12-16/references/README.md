# 第 24 课资料

- 正式论文：Anuj Kalia、Michael Kaminsky、David G. Andersen，Datacenter RPCs can be General and Fast，USENIX NSDI 2019。[会议页面与演讲](https://www.usenix.org/conference/nsdi19/presentation/kalia) · [正式 PDF](https://www.usenix.org/system/files/nsdi19-kalia.pdf)。未找到明确的全文公开再分发授权，未镜像整篇 PDF。
- `erpc-fig3.webp`：正式 PDF 第 8 页（印刷页 7）Fig. 3，只裁取协议图、图例与图注，未改箭头。用于说明业务执行插在哪段协议上及图中没有表示什么，不替代论文。§7.2 的 p99 对照来自论文正文。
- [eRPC 上游代码](https://github.com/efficient/eRPC)；[UCX 1.20 C 回调定义](https://github.com/openucx/ucx/blob/v1.20.0/src/ucp/api/ucp_def.h)。UCX 是工程类比，不是 eRPC 的实现，也不说明 JUCX 有同等 API。
- 源码仅备份与线程注册接口相关的 [src/nexus.h](https://github.com/efficient/eRPC/blob/de83dab3eab4a0fb19bfc4881c11d4a6b89ff17d/src/nexus.h)，固定提交 `de83dab3eab4`，另附[上游版权与许可声明](eRPC-LICENSE-NOTICE)及 [Apache 2.0 全文](Apache-2.0.txt)。不含依赖，不当作 2019 实验代码快照。
