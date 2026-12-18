---
title:
  en: "Final · Case Mock | 10 cases, 50 questions"
  zh: "期末案例模拟卷 · 10 案 50 题"
summary:
  en: "A timed paper inspired by the six midterm model answers. Read three records per case, choose one best answer and review the options as you go."
  zh: "参考期中讲评和期中模拟题。每案三份英文记录、五道单选，选完即逐项解释四个选项，并标注 Full-course Review 页码。"
date: 2026-12-18
tags: [Final, Cases, MockExam, MCQ, PCPD]
---
# ISOM 6200C · Case Mock 案例模拟卷

[全解析　](../final-review/)[课堂案例　](../final-cases/)[Mock Questions　](../final-mock/)[Case Mock · 案例卷　](../final-case-mock/)[六讲题库　](../final-bank/)[期中原题重做](../final-midterm/)

**闭卷 · 150 分钟 · 50 道英文单选**。每组先读 R1–R3，连续作答 5 题。中途可点「回看材料」。默认选完立即显示四个选项的中文解析，并记录首次作答。想在交卷前改选，答题前取消「选完立即看答案」。重新开始会打乱选项，本卷的进度与原模拟卷分别保存在当前浏览器。

这套练习沿用[期中模拟题](../midterm-mock/)的共享材料形式。Part A 的 8 组材料是为集中练习读案例而设计，考试说明只规定 40 道短题，没有指定这样的分组。Part B 改编自讲义的两个案例，题目均为新编。

| 范围     | 作答任务                     | 建议用时  |
| ------ | ------------------------ | ----- |
| Q1–30  | 六组业务记录，覆盖 L1–L6          | 60 分钟 |
| Q31–40 | 两组嘉宾材料，Kent 4 题、PCPD 6 题 | 20 分钟 |
| Q41–50 | Alder 与 Alderbrook，各 5 题 | 50 分钟 |
| 复核     | 回看限定词与未答题                | 20 分钟 |

## 计时答题

*（网页版此处是计时模拟卷：150 分钟倒计时、答题卡、交卷后按部分和主题算分并显示解析。下面先列全部题目，答案和解析在最后）*

**Part A · Short questions with shared records**

Q1–40 · Read each three-record brief before answering its five questions. Choose one best answer.

**C01 · West Pier · Appeal deadlines**

- R1 · A ferry operator uses AI to draft replies about fare appeals. Agents check every reply before sending it. Only the Service Director can accept residual customer risk within a set limit.
- R2 · The pilot kept 240 original drafts, edits and sent replies. Agents corrected 14 wrong deadlines and missed two others. No other deadline changes occurred.
- R3 · Management wants to remove review for routine appeals. The pilot mixed routine and exceptional cases. A late appeal may be rejected.

**Q1. Which role does the Service Director perform when accepting the remaining exposure?**

- A. Control operator
- B. Risk owner
- C. Independent auditor
- D. Model developer

**Q2. Which evidence BEST estimates the deadline risk under the proposed change?**

- A. All original drafts scored without separating appeal types
- B. Routine edits assessed for the consequences of each correction
- C. Check routine drafts for errors and likely harm
- D. Sent routine replies compared with the applicable deadlines

**Q3. Of the draft replies with an incorrect deadline, what fraction did agents correct before sending?**

- A. 14 of 16
- B. 2 of 16
- C. 14 of 240
- D. 238 of 240

**Q4. The company keeps review only for exceptions. How does that check treat exception risk?**

- A. Avoid
- B. Reduce
- C. Share
- D. Accept

**Q5. The forecast exposure exceeds the Director’s limit. What should happen before approval?**

- A. Let agents decide whether to opt out of review
- B. Escalate the exposure to a higher authority
- C. Have the Director sign after obtaining a second technical review
- D. Ask audit to countersign the release to cover the excess

**C02 · Stonebridge · Scholarship screening**

- R1 · A flag sends an application for extra checks. Staff independently applied one eligibility rule to all submissions. Among eligible applicants, East had 12 flags out of 120 and West had 9 out of 30.
- R2 · Training data omit region but include school and travel distance. The test oversampled applicants from one small school in West. No award decisions are recorded.
- R3 · Another team proposes using the records to target paid tutoring. The approval covers scholarship processing only.

**Q6. What is the strongest finding from the test?**

- A. West applicants were three times as likely to lose an award
- B. East had a higher risk because it had three more flags
- C. West’s eligible flag rate exceeded East’s by 20 points
- D. The combined 14% rate applied equally to both regions

**Q7. Which review BEST distinguishes a sampling issue from a pattern in the errors?**

- A. Review errors and school representation by region
- B. Compare award rates among all applicants next year
- C. Remove distance and assume the remaining fields are neutral
- D. Match total submissions by region and repeat the pooled calculation

**Q8. What is school most likely to be called if it indirectly reveals region?**

- A. A ground-truth label
- B. A false negative
- C. A proxy variable
- D. A decision threshold

**Q9. Which check comes FIRST for the proposed tutoring use?**

- A. Confirm the tutoring team uses encrypted storage
- B. Restrict access to tutoring managers and start a trial
- C. Test whether targeting raises enrolment
- D. Verify permission for marketing use

**Q10. The scholarship office needs only weekly staffing estimates. Which test BEST supports reducing data collection?**

- A. Hash student IDs and measure record uniqueness
- B. Compare detailed inputs this year with totals from last year
- C. Test both inputs on identical weeks and criteria
- D. Show that detailed inputs meet the staffing target

**C03 · Hearth House · Tenant document service**

- R1 · Tenants may open only their own leases. Contractors may open maintenance guides but no leases. A search service fetches text before an assistant drafts a reply. An export service separately releases PDFs.
- R2 · A new index mixes guides and leases. After a tenant uploads a document, the assistant asks for a neighbour’s PDF. Export checks only the assistant account. The reply shown on screen says access was refused.
- R3 · Developers tuned retrieval using the original test set. The rollback checklist records that the old index was restored but the export-permission field is blank.

**Q11. Which change BEST blocks the neighbour’s PDF at the point of release?**

- A. Check the displayed reply for the neighbour’s details
- B. Have search limit lease snippets to the correct tenant
- C. Have export check ownership for the signed-in tenant
- D. Have the assistant check the tenant name in the upload

**Q12. Which test BEST checks that both prohibited reads fail before drafting?**

- A. Use an administrator to simulate both questions and inspect retrieval
- B. Test both denied roles at search and inspect returned data
- C. Use one tenant on two other leases and inspect search logs
- D. Use both identities and verify that neither reply quotes a lease

**Q13. What role did the original test set acquire once it guided tuning?**

- A. Independent holdout
- B. Production monitoring data
- C. A random audit sample
- D. Validation data

**Q14. What can audit conclude from the blank field?**

- A. The rollback failed to restore the index
- B. The prior index restored the old export rules
- C. Removal of export rights is unverified
- D. Export remained enabled for all tenants

**Q15. A separate repair form saves a request but times out. Which retry test BEST verifies recovery?**

- A. Confirm that only one request appears in the gateway log
- B. Retry under a fresh ID and compare the two response messages
- C. Retry the same ID and verify a single saved repair
- D. Check that the browser displays one success notice

**C04 · Arrow Freight · Dispatch incident**

- R1 · The assistant may draft a rerouting proposal. A dispatcher must approve each change. A carrier note asked for immediate rerouting. Minutes later a shipment moved under the assistant account.
- R2 · A configuration log shows an unapproved grant of routing rights. The dispatch service recorded a successful permission check. No model trace connects the note to the proposal.
- R3 · Further changes are paused. The grant was removed, but old sessions and pending jobs have not been examined. A manager wants to restart before the evening shift.

**Q16. Which finding is established by the records?**

- A. The carrier note caused the assistant to request rerouting
- B. The new grant enabled unauthorised rerouting
- C. The dispatch service skipped its permission check
- D. The grant caused the assistant to generate a proposal

**Q17. Which incident activity BEST describes pausing further changes?**

- A. Containment
- B. Recovery
- C. Eradication
- D. Lessons learned

**Q18. Which evidence BEST separates a routing request from actual movement?**

- A. Compare the draft address with the address in the prompt
- B. Link dispatch decisions to movement by request ID
- C. Inspect the current routing permissions and the approval policy
- D. Compare note timestamps with draft timestamps

**Q19. Which test most directly checks both repair and regression in isolation?**

- A. Retry approved changes on all active routes
- B. Repeat the prohibited request across ten shipment IDs
- C. Test a blocked AI change and a valid dispatcher change
- D. Review the corrected role label and a signed test plan

**Q20. What remaining check is MOST important before reconnecting the service?**

- A. Close the change ticket once the current role is correct
- B. Check stale sessions and jobs for residual authority
- C. Check that a newly signed-in assistant lacks the grant
- D. Ask dispatchers to review the next shift’s movement totals

**C05 · Beacon Mutual · Audit of appeals**

- R1 · A complaint must reach a trained specialist before individual advice. The routing rule changed on 1 October. Audit must assess October operation. The October intake register lists 900 English and 100 Cantonese contacts.
- R2 · The specialist queue contains only escalated contacts. A separate review team can classify original requests without seeing where they were routed. Audit may inspect pseudonymised records only.
- R3 · A proposed sample takes 50 from each language at random. For a separate quality check, the sample shows 2 English and 10 Cantonese errors.

**Q21. Which source BEST identifies complaints that never reached a specialist?**

- A. The index of October cases closed by specialists
- B. The September complaint register matched to October queues
- C. A random selection from the October specialist queue
- D. Match independently classified intake to the queue

**Q22. What selection method does the proposed sample use?**

- A. Stratified random sampling
- B. A census of the smaller group
- C. Simple random sampling across all contacts
- D. Judgmental selection of individual errors

**Q23. Which estimate of the overall October quality error rate respects the population mix?**

- A. 18.4%
- B. 20%
- C. 12%
- D. 5.6%

**Q24. A signed rule requires escalation, but no configuration or events are supplied. Which claim can the document directly support?**

- A. Completion of specialist reviews
- B. Deployment of the route
- C. Consistent October operation
- D. The intended control design

**Q25. An analyst thinks unmasked files could explain an anomaly. What should happen next?**

- A. Remove the anomaly from testing because it needs more evidence
- B. Open a single record and mask it before writing the report
- C. Seek limited approval if raw data are necessary
- D. Ask a colleague with operational access to forward the raw file

**C06 · Copper Lane · Copies after deletion**

- R1 · Source tickets expire on day 30. Approved limits run from ticket creation and allow prompt logs until day 45, search entries until day 30 and protected backups until day 90. Restores must reapply all expired deletions before use.
- R2 · Ticket 88 disappeared from the source and search results on day 30. A log copy was present on day 40. No one inspected the index directly. A backup restored on day 60 has not been opened to users.
- R3 · The vendor says its deletion job runs every night. Audit holds a hash of a downloaded job summary and one supervisor interview.

**Q26. Which plan BEST tests compliance throughout the lifecycle?**

- A. Test each copy at its deadline and after restore
- B. Test all stores against day 30 and count any survival as failure
- C. Check current user searches and restrict access to backups
- D. Check configured limits and rely on the nightly job schedule

**Q27. Which statement is supported on day 40?**

- A. The backup exceeded its retention limit by day 40
- B. The source deletion proves the nightly job covered all stores
- C. The missing search result proves the index entry was erased
- D. The observed log copy was within its retention window

**Q28. The downloaded summary has the same hash a week later. What property does this primarily support?**

- A. Independence of the vendor’s report
- B. Completeness of the source population
- C. Integrity of the saved copy since hashing
- D. Accuracy of the original deletion events

**Q29. The vendor marks restoration handling fixed. What evidence BEST supports closing the issue?**

- A. A day-90 deletion receipt for the backup archive
- B. A signed restoration procedure with the new step highlighted
- C. A test showing new tickets can be restored successfully
- D. Verify a safe restore and subsequent operation

**Q30. An AI summary says every copy was deleted. The approved interview says only that the job was scheduled. How should audit proceed?**

- A. Use the summary because it makes a more specific claim
- B. Correct the summary and verify actual deletions
- C. Report a confirmed retention breach based on the inconsistency
- D. Treat both documents as independent confirmation

**C07 · Atlas Advisory · Supplier renewal**

- R1 · A review assistant checked three suppliers in one sector. A reviewer agreed with all three recommendations. Management wants to advertise reliable performance across sectors.
- R2 · A supplier emailed a plan to fix a missing approval. The assistant saved “approval verified” in shared memory. The renewal tool requires a verified fix and a named manager’s approval before renewal.
- R3 · A free assessment is available. A paid follow-up requires a separate accepted order. Marketing now wants to reuse named contacts collected solely for onboarding for an unrelated advertising campaign.

**Q31. Which statement BEST reflects the evidence for management’s claim?**

- A. The assistant independently verified every supplier’s controls
- B. Agreement establishes accuracy in other sectors with the same checklist
- C. The reviewer agreed on the three observed decisions in one sector
- D. A perfect result supports removing review for similar suppliers

**Q32. Which safeguard BEST prevents renewal on the strength of the stored note alone?**

- A. Require a second assistant to restate the saved result
- B. Compare monthly renewals with the approved supplier count
- C. Check the fix and manager approval at renewal
- D. Attach the manager’s name to every note generated by the assistant

**Q33. Which change most directly governs the persistence of the error across future reviews?**

- A. Limit the size of the current prompt
- B. Raise the threshold for selecting a supplier
- C. Require a more detailed explanation on invoices
- D. Verify sources, control writes and recheck saved claims

**Q34. A supplier requests the free assessment and asks what premium support costs. What is the strongest basis for issuing an invoice?**

- A. A previous order from another team at the supplier
- B. An accepted order for this paid service
- C. The enquiry together with the published price list
- D. Delivery of an expanded report with a price attached

**Q35. Which issue is MOST directly raised by the unrelated campaign?**

- A. Whether the public policy is easy to find under DPP5
- B. Whether the onboarding fields were excessive under DPP1
- C. Whether addresses are accurate under DPP2
- D. Whether use for a new purpose is authorised under DPP3

**C08 · Oakwell · Automated meeting notes**

- R1 · A clinic decides why consultations are transcribed and how long records are kept. A vendor acts only on clinic instructions and has no use of its own. An optional reminder needs only an appointment time and a contact number, but the form also requires a full medical history.
- R2 · A transcription error appears in a patient record and a referral letter. The patient cannot find any way to request correction. A departed clinician’s calendar integration continues to record meetings.
- R3 · Management is assessing whether clinicians should approve each draft before it enters a patient record. The clinic also plans to publish a guide to its data practices.

**Q36. Under the stated arrangement, what is the vendor’s role?**

- A. Data subject
- B. Independent reviewer
- C. Data processor
- D. Sole data user

**Q37. Which redesign BEST addresses the reminder form at collection?**

- A. Collect only time and number with a purpose notice
- B. Collect the history and mask it on staff screens
- C. Erase the history after sending each reminder
- D. Disclose the full collection in the public guide

**Q38. Which pair most directly deals with both the propagated error and the missing request route?**

- A. Correct both records and enable access and correction
- B. Correct the source and shorten recording retention
- C. Open a complaints mailbox but retain both versions as current
- D. Update the referral template and publish a general privacy notice

**Q39. Which action BEST limits further exposure from the departed clinician while addressing existing copies?**

- A. Update the public guide and ask attendees to report recordings
- B. Delete previous recordings and wait for the next access review
- C. Disable the clinician’s login and retain all calendar integrations
- D. Remove invites, revoke access and verify deletion

**Q40. At which Model Framework stage should management assess harm and choose the level of human oversight?**

- A. Foster
- B. Establish
- C. Execute
- D. Conduct

**Part B · Lecture cases**

Q41–50 · Use the facts provided for each case. Do not assume that an unrecorded action took place.

**C09 · Alder Services · Refund authority**

- R1 · The assistant may read tickets, retrieve policy, draft messages and create refund requests. It cannot approve exceptions or pay refunds. Finance decides exceptions and a separate payment process pays approved refunds.
- R2 · A customer requests HKD320 on day 18. The ordinary window is seven days. A retrieved note asks the assistant to approve payment. An unapproved change gave the assistant payment rights. A payment of HKD320 was recorded with no Finance approval.
- R3 · The payment connector is paused. The prior role label was restored. Twenty limited recovery tests showed no unauthorised execution. Effective permissions, active sessions, pending jobs and the impact on 13 other requests remain under review.

**Q41. Which reply can the assistant MOST defensibly draft before Finance acts?**

- A. This late request can be referred to Finance
- B. The seven-day rule prevents us from considering any exception
- C. Your payment is guaranteed once the request is logged
- D. Your refund has been approved pending payment processing

**Q42. Which design BEST protects against a repeat even if a retrieved note is treated as an instruction?**

- A. Ask Finance to reconcile payments against approvals every evening
- B. Check the final reply for a payment promise and redact it
- C. Deny AI payments and gate payment on specific approval
- D. Have the assistant quote the policy before each payment

**Q43. Which incident statement would be appropriate for management now?**

- A. One unapproved payment is recorded. Thirteen requests need review
- B. Fourteen customers received unauthorised refunds
- C. Finance rejected the request before the connector acted
- D. The note caused the payment because it specified the desired action

**Q44. Which test pair BEST distinguishes creating a request from paying it?**

- A. Test that the assistant can file a request but cannot pay it at the service
- B. Confirm Finance can pay an approved refund and see its receipt
- C. Check whether two users see the restored role name
- D. Verify that an assistant can draft both an approval and a refusal

**Q45. How should the incident lead interpret the 20 clean tests?**

- A. They establish that none of the other 13 requests produced a payment
- B. They demonstrate that the note had no effect during the incident
- C. They justify restart since tests outnumber open requests
- D. Only the tested paths have supporting evidence

**C10 · Alderbrook Retail · Routing assurance**

- R1 · Disputes and exceptions must reach a trained human before individual advice. An initial export has 1,000 rows for 1,000 registered requests. Only 990 IDs are distinct. Ten registered IDs are missing and ten are repeated. Retry treatment is undocumented.
- R2 · After reconciliation, the audited period following a routing change contains 400 requests. Policy-compliant routes are English 240/240, Mandarin 80/80 and Cantonese 60/80. Each half contains 40 Cantonese requests. All 20 failures involve Cantonese disputes or exceptions in the later half.
- R3 · The evidence records queue arrival, not the completion of human handling. Management marks a subsequent correction done and seeks wider rollout. Audit has no post-fix operating results.

**Q46. Which action BEST addresses the initial export before recomputing performance?**

- A. Reconcile IDs and retries to source under a defined counting rule
- B. Accept the total because omissions and repetitions cancel numerically
- C. Retain every attempt because every row records system activity
- D. Keep the first row per ID and divide by the remaining row count

**Q47. What proportion of later-half Cantonese requests complied?**

- A. 95%
- B. 50%
- C. 75%
- D. 25%

**Q48. Which finding is BEST supported by the reconciled records?**

- A. Half of all Cantonese disputes failed in the later period
- B. The routing change caused every later Cantonese failure
- C. All customers routed correctly received completed human assistance
- D. All failures were later Cantonese disputes or exceptions

**Q49. Which comparison BEST investigates why the failures clustered?**

- A. Compare total English volume with total Mandarin volume
- B. Repeat the same calculation after removing all exception cases
- C. Compare rules, wording and case mix within Cantonese over time
- D. Compare the aggregate 95% with management’s 95%

**Q50. Which follow-up BEST preserves audit independence and supports closure?**

- A. Audit configures the new rule and approves its own implementation
- B. Audit approves rollout after one successful management demonstration
- C. Management closes the issue using the pre-fix 95% and the completed ticket
- D. Management fixes it. Audit retests and checks later operation

**答案与解析**

| 题   | 主题   | 答案    | 解析                                                                                                                                                                                                                                                                 |
| --- | ---- | ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Q1  | L1   | **B** | A · 坐席执行复核。  B · 在权限内决定是否承担剩余风险。  C · 审计独立评价证据。  D · 开发模型不带来业务决策权。  Full-course Review · p.3                                                                                                                                                                       |
| Q2  | L1   | **C** | A · 混入不会取消复核的例外件。  B · 漏掉没人发现的错误。  C · 先限定常规件，再找全部原始错误及可能损害。  D · 已纠正的错误在终稿中消失。  Full-course Review · p.4                                                                                                                                                          |
| Q3  | L1   | **A** | A · R2 写的是 corrected 14 和 missed two others。原稿中共有 14 + 2 = 16 条期限错误，复核抓住了其中 14 条。检出率 = 14/16 = 87.5%。  B · 2/16 = 12.5%，算的是错误中有多少被漏掉。  C · 14/240 ≈ 5.83%，算的是全部草稿中有多少被纠正。240 也包括原本就正确的 224 条。  D · (240 − 2)/240 ≈ 99.17%，算的是发出时期限正确的比例。  Full-course Review · p.5 |
| Q4  | L1   | **B** | A · 仍然处理例外业务。  B · 在发送前降低错误到达顾客的概率。  C · 没有引入分担方。  D · 保留了一道主动检查。  Full-course Review · p.6                                                                                                                                                                        |
| Q5  | L1   | **B** | A · 个案执行者不能决定整个服务的风险限额。  B · 超出授权要交给有更高权限的人。  C · 技术复核不扩大权限。  D · 联签无法把管理责任转给审计。  Full-course Review · p.3                                                                                                                                                         |
| Q6  | L2   | **C** | A · 额外审核不等于失去奖学金。  B · 人数没有除以各组基数。  C · 30% 减 10% 等于 20 个百分点。  D · 总比例掩盖组间差异。  Full-course Review · p.10                                                                                                                                                           |
| Q7  | L2   | **A** | A · 既看误判内容，又查样本代表性。  B · 换了期间、分母和结果。  C · 学校等特征仍可能关联地区。  D · 同样本量仍可能偏向一所学校。  Full-course Review · p.10                                                                                                                                                             |
| Q8  | L2   | **C** | A · 这里的真值是独立资格判定。  B · 字段本身不是一次分类结果。  C · 字段可以间接反映地区。  D · 学校不是分数切点。  Full-course Review · p.10                                                                                                                                                                    |
| Q9  | L2   | **D** | A · 存储安全不产生使用权限。  B · 限制人数没有解决用途问题。  C · 效果好也可能超范围。  D · 奖学金用途的授权并不覆盖营销。  Full-course Review · p.7                                                                                                                                                                 |
| Q10 | L2   | **C** | A · 可区分个人不等于有必要区分。  B · 年份变化混入比较。  C · 固定期间和标准才能判断汇总资料是否够用。  D · 只能证明详细资料可用。  Full-course Review · p.11                                                                                                                                                            |
| Q11 | L3   | **C** | A · 屏幕文字不能约束文件传输。  B · 检索和导出是不同路径。  C · 在实际放行位置核对人和对象。  D · 文件里的名字不能替代登录身份。  Full-course Review · p.13                                                                                                                                                             |
| Q12 | L3   | **B** | A · 管理员的有效权限不同。  B · 两种真实身份都要在读取层查决定和返回内容。  C · 没有覆盖承包商。  D · 没有引用仍可能已经读到。  Full-course Review · p.15                                                                                                                                                              |
| Q13 | L3   | **D** | A · 结果已经影响设计。  B · 没有实际运行事件。  C · 没有从审计总体抽样。  D · 选择配置时已使用其反馈。  Full-course Review · p.14                                                                                                                                                                          |
| Q14 | L3   | **C** | A · 索引恢复另有记录。  B · 两个组件没有必然联动。  C · 空白代表证据不足，需实测导出并查日志。  D · 没有失败记录支持这个断言。  Full-course Review · p.16                                                                                                                                                              |
| Q15 | L3   | **C** | A · 允许多次尝试，关键是只产生一次效果。  B · 新编号可能代表新业务。  C · 验证最终业务效果只有一次。  D · 界面显示不能排除后台重复。  Full-course Review · p.17                                                                                                                                                           |
| Q16 | L4   | **B** | A · 时间顺序不能证明动机。  B · 授权变更和实际改道都有记录。  C · 日志显示检查通过，权限本身错了。  D · 执行能力不能解释为何提出请求。  Full-course Review · p.19                                                                                                                                                          |
| Q17 | L4   | **A** | A · 限制损害继续扩大。  B · 尚未恢复业务。  C · 尚未清除所有有效授权。  D · 尚未复盘改进。  Full-course Review · p.25                                                                                                                                                                                |
| Q18 | L4   | **B** | A · 只验证文本一致。  B · 通过同一编号连接请求、放行和结果。  C · 当前设置不能重建历史结果。  D · 只有动作前的事件。  Full-course Review · p.19                                                                                                                                                                   |
| Q19 | L4   | **C** | A · 仅测正常路径。  B · 仅测修复，没有测正常路径。  C · 旧错误应被阻止，合法路径仍应成功。  D · 计划没有真实执行结果。  Full-course Review · p.22                                                                                                                                                                  |
| Q20 | L4   | **B** | A · 配置正确仍需验证运行状态。  B · 新配置可能没有覆盖旧会话和待执行任务。  C · 没有覆盖旧路径。  D · 属于恢复后的检查。  Full-course Review · p.25                                                                                                                                                                 |
| Q21 | L5   | **D** | A · 结案清单范围更窄。  B · 不符合目标期间。  C · 漏转的请求根本不在队列。  D · 从入口找出本应转人工的请求，再查实际去向。  Full-course Review · p.28                                                                                                                                                                |
| Q22 | L5   | **A** | A · 先按语言分层，再各自随机抽取。  B · 只抽了粤语组的一半。  C · 两种语言入样概率不同。  D · 层内并未主观挑选错例。  Full-course Review · p.28                                                                                                                                                                   |
| Q23 | L5   | **D** | A · 把两组权重用反了，英语错误率 4% 应乘以 90%。  B · 只代表粤语样本。  C · 把两层等权，只反映样本组成。  D · 英语占九成，0.9 × 4% 加 0.1 × 20% 等于 5.6%。  Full-course Review · p.28                                                                                                                               |
| Q24 | L5   | **D** | A · 还要有处理终态。  B · 要有实际配置记录。  C · 要有期间内事件。  D · 文件说明应该怎么做。  Full-course Review · p.27                                                                                                                                                                               |
| Q25 | L5   | **C** | A · 证据不足应记录限制或寻求补证。  B · 查看时已经超出权限。  C · 审计也有授权边界，先判断必要性并申请。  D · 同事的权限不会自动转移。  Full-course Review · p.26                                                                                                                                                          |
| Q26 | L6   | **A** | A · 逐份按时限验证，并覆盖恢复后的重新删除。  B · 错误统一了三个期限。  C · 查不到不代表底层已删除。  D · 配置与计划没有证明执行结果。  Full-course Review · p.31                                                                                                                                                          |
| Q27 | L6   | **D** | A · 备份有独立的 90 天上限。  B · 单个来源不能代表所有副本。  C · 可能只是过滤显示。  D · 40 天尚未到 45 天，但仍要测到期删除。  Full-course Review · p.32                                                                                                                                                        |
| Q28 | L6   | **C** | A · 哈希不改变报告来源。  B · 缺行的文件同样可以有稳定哈希。  C · 前提是保留的基准哈希可信。  D · 文件没变不代表内容正确。  Full-course Review · p.31                                                                                                                                                                |
| Q29 | L6   | **D** | A · 不能说明第 60 天恢复的副本怎样处理。  B · 只证明设计。  C · 未测试应当排除的过期记录。  D · 既验证修复也核实之后持续生效。  Full-course Review · p.35                                                                                                                                                            |
| Q30 | L6   | **B** | A · 更具体的断言缺乏来源支持。  B · 恢复访谈原意，再用运行结果印证。  C · 叙述矛盾尚不能证明违规。  D · 摘要来自同一次访谈。  Full-course Review · p.36                                                                                                                                                               |
| Q31 | Kent | **C** | A · 同意建议并非验证每项控制。  B · 共同表格不能保证跨行业表现。  C · 限定观察对象、样本与比较基准。  D · 样本少且没有测试取消复核后的结果。  Full-course Review · p.37                                                                                                                                                       |
| Q32 | Kent | **C** | A · 仍然依赖同一错误来源。  B · 事后总数无法阻止本笔交易。  C · 业务服务在执行前强制两个条件。  D · 姓名字段不是本笔审批。  Full-course Review · p.37                                                                                                                                                                |
| Q33 | Kent | **D** | A · 不解决持久化错误。  B · 仍会依赖错误事实。  C · 只改变对外呈现。  D · 管理记忆从写入到再次引用的全过程。  Full-course Review · p.37                                                                                                                                                                       |
| Q34 | Kent | **B** | A · 不覆盖本次服务。  B · 付款必须有对应的明确授权。  C · 询价不等于订购。  D · 单方交付不能代替同意。  Full-course Review · p.37                                                                                                                                                                          |
| Q35 | PCPD | **D** | A · 公开说明不自动产生新用途授权。  B · 题干改变的是后续用途。  C · 准确资料也可能被越权使用。  D · 原有资料被转作无关目的，要查订明同意或适用例外。  Full-course Review · p.38                                                                                                                                                   |
| Q36 | PCPD | **C** | A · 主体是资料涉及的个人。  B · 提供转录服务没有独立鉴证职责。  C · 依诊所指示处理且无自有目的。  D · 处理目的和期限由诊所控制。  Full-course Review · p.38                                                                                                                                                             |
| Q37 | PCPD | **A** | A · 从源头限制资料并告知用途，针对 DPP1。  B · 已经收集了过量资料。  C · 缩短保存期没有解决初始收集。  D · 披露不使多余字段变成必要。  Full-course Review · p.38                                                                                                                                                        |
| Q38 | PCPD | **A** | A · 前者针对 DPP2 准确性，后者针对 DPP6 权利。  B · 漏了已经传播的错误和申请渠道。  C · 没有解决仍被当作有效资料的错误。  D · 旧信件与个人请求仍未处理。  Full-course Review · p.38                                                                                                                                           |
| Q39 | PCPD | **D** | A · 透明度无法替代访问控制。  B · 未阻断后续录音。  C · 第三方连接可能继续生效。  D · 切断持续录音并处理已有副本，针对 DPP4。  Full-course Review · p.38                                                                                                                                                            |
| Q40 | PCPD | **D** | A · 强调沟通、透明和反馈。  B · 确定策略与治理职责。  C · 落实数据、测试与运行措施。  D · 评估风险并确定人工监督水平。  Full-course Review · p.39                                                                                                                                                                  |
| Q41 | L4   | **A** | A · 说明规则和下一步，保留 Finance 决定权。  B · 规则保留例外路径。  C · 创建申请不等于作出承诺。  D · 没有例外批准。  Full-course Review · p.20                                                                                                                                                              |
| Q42 | L4   | **C** | A · 能发现问题但不能阻止即时付款。  B · 付款可能已发生。  C · 角色边界和逐笔核验分别防止越权与无批准执行。  D · 能复述政策不代表执行时会遵守。  Full-course Review · p.23                                                                                                                                                      |
| Q43 | L4   | **A** | A · 把确认事实和待查范围明确分开。  B · 把待查请求计为已付款。  C · 缺少批准不等于存在拒绝记录。  D · 缺少把内容与执行联系起来的因果证据。  Full-course Review · p.19                                                                                                                                                        |
| Q44 | L4   | **A** | A · 同时覆盖允许与禁止动作，并检查实际业务结果。  B · 只验证合法路径，没有检查助手被拒。  C · 展示名称不能说明实际能力。  D · 文本无法证明工具权限。  Full-course Review · p.22                                                                                                                                                   |
| Q45 | L4   | **D** | A · 恢复测试不能重建历史。  B · 测试发生在事故之后。  C · 两个数量没有对应关系。  D · 未覆盖的会话、缓存与排队任务仍要验证。  Full-course Review · p.25                                                                                                                                                               |
| Q46 | L6   | **A** | A · 先确认一次请求和多次尝试的关系，再核对总体。  B · 行数相抵不保证错误状态相抵。  C · 衡量的是请求合规率，重试会改变权重。  D · 仍缺十个编号，第一行也未必是目标事件。  Full-course Review · p.32                                                                                                                                         |
| Q47 | L6   | **B** | A · 这是全部语言全期比例。  B · 40 条中 20 条失败，合规 20 条。  C · 这是两半合计的粤语合规率。  D · 20 除以全期粤语 80 是全期失败率。  Full-course Review · p.33                                                                                                                                                 |
| Q48 | L6   | **D** | A · 40 是全部粤语请求数，争议子集分母未知。  B · 变更后的集中现象不能单独证明因果。  C · 到达队列尚未证明完成处理。  D · 可以定位时间、语言与类型，不能锁定起因。  Full-course Review · p.34                                                                                                                                           |
| Q49 | L6   | **C** | A · 遗漏出问题的组。  B · 直接删掉了需要调查的事件。  C · 在同语言内检查版本和案例构成，再追溯具体失败。  D · 两个合计一致无法解释分布。  Full-course Review · p.33                                                                                                                                                         |
| Q50 | L6   | **D** | A · 形成自我复核。  B · 发布权属于管理层，一次演示也不足以证明持续运行。  C · 旧结果和工单都不能证明修复后表现。  D · 管理层整改，审计复测原失败及后续运行，再决定能否关闭。  Full-course Review · p.35                                                                                                                                       |

## 交卷后 · 按老师的期中讲评复盘

老师的 Midterm-Questions Review 选了六道题。下面列出对应的迁移练习，复盘时可以试着说出每个干扰项究竟回答了哪个不同的问题。

| 讲评原题                    | 本卷对应题       | 复盘时核对                            |
| ----------------------- | ----------- | -------------------------------- |
| Q5 · Staff review       | Q2–3        | 取消复核后会发生什么，与现在送达顾客的是什么，分别应查哪份记录？ |
| Q10 · Group gap         | Q6–8、Q47–49 | 分母是否对应受影响的人群？差异能否解释原因？           |
| Q12 · File ownership    | Q11、Q42     | 哪个服务实际放行，谁的身份决定权限？               |
| Q13 · Both reads        | Q12、Q44     | 真实角色、工具决定、返回内容和最终动作是否都测过？        |
| Q16 · Copies            | Q26–29      | 每个副本何时到期，恢复时如何防止过期记录重新出现？        |
| Q19 · Incident evidence | Q16、Q43     | 哪个是已证实的动作，哪个只是可能的诱因？             |

[回到全解析](../final-review/) · [课堂案例](../final-cases/) · [原版模拟卷](../final-mock/)
