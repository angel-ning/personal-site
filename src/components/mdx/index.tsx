import type { ReactNode } from "react";
import osi from "./data/osi.json";
import { SwitchLab } from "./switch-lab";
import { PyObjectLab } from "./py-object-lab";
import { TriageLab } from "./triage-lab";
import { OverfitLab } from "./overfit-lab";
import { PyIntroSortQuiz } from "./py-intro-sort-quiz";
import { CodeTrace } from "./code-trace";
import { FStringLab, BranchLab, SliceLab, NestedPathLab, TemperatureLab } from "./py-labs";
import { PyNotebookSortQuiz } from "./py-notebook-sort-quiz";
import { AiFlowLab } from "./ai-flow-lab";
import { LoopLab } from "./loop-lab";
import { PilotEvidenceLab } from "./pilot-evidence-lab";
import { GovSortQuiz } from "./gov-sort-quiz";
import { CopyTraceLab } from "./copy-trace-lab";
import { PermissionGateLab } from "./permission-gate-lab";
import { MemoryGovernanceLab, ServiceGateLab, TrainingEvidenceLab } from "./grc-talk-labs";
import { SubgroupGapLab } from "./subgroup-gap-lab";
import { PrivacySortQuiz } from "./privacy-sort-quiz";
import { DataQualityLab } from "./data-quality-lab";
import { AccuracyTrapLab } from "./accuracy-trap-lab";
import { ChangeImpactLab } from "./change-impact-lab";
import { LifecycleSortQuiz } from "./lifecycle-sort-quiz";
import { Lec4SortQuiz } from "./lec4-sort-quiz";
import { AlderGateLab, GroupScoreLab, RestartCheckLab } from "./alder-labs";
import { Lec5SortQuiz } from "./lec5-sort-quiz";
import { ClaimEvidenceLab, RouteOutcomeLab, SampleCheckLab, SampleDesignLab } from "./audit-labs";
import { Lec6SortQuiz } from "./lec6-sort-quiz";
import { FinalSortQuiz } from "./final-sort-quiz";
import { TemplateCloze } from "./template-cloze";
import { RateLab } from "./rate-lab";
import { QuestionBank6200 } from "./bank6200";
import { FinalMCQ, FinalNav, AaiaPractice } from "./final6200";
import { MockExam } from "./mock-exam";
import { ActionClosureLab, DataProfileLab, ExportReconcileLab, FindingBuilderLab, GroupBreakdownLab } from "./evidence-labs";
import { FcsDemo } from "./fcs-demo";
import { IpAnalyzer } from "./ip-analyzer";
import { MCQ } from "./mcq";
import { LayerQuiz } from "./layer-quiz";
import { RelAlgebraLab } from "./rel-algebra-lab";
import { BufferPoolLab } from "./buffer-pool-lab";
import { EerConstraintLab } from "./eer-constraint-lab";
import { HierarchyExplorer } from "./hierarchy-explorer";
import { FairCalculator } from "./fair-calculator";
import { ControlRoiCalculator } from "./control-roi-calculator";
import { InsuranceCalculator } from "./insurance-calculator";
import { SynFloodLab } from "./syn-flood-lab";
import { PkiTrustLab } from "./pki-trust-lab";
import { RiskAssessmentLab } from "./risk-assessment-lab";
import { PmrQuiz } from "./pmr-quiz";
import { CardinalityLab } from "./cardinality-lab";
import { NormalizationLab } from "./normalization-lab";
import { ThreatActorQuiz } from "./threat-actor-quiz";
import { FirewallRuleLab } from "./firewall-rule-lab";
import { VendorTierCalculator } from "./vendor-tier-calculator";
import { TcpHandshakeLab } from "./tcp-handshake-lab";
import { WindowLab } from "./window-lab";
import { PortLab } from "./port-lab";
import { SubnetLab } from "./subnet-lab";
import { SubnetPlanner } from "./subnet-planner";
import { SqlPipelineLab } from "./sql-pipeline-lab";
import { JoinLab } from "./join-lab";
import { GrantLab } from "./grant-lab";
import { NormalizeWalkthrough } from "./normalize-walkthrough";
import { FdFinderLab } from "./fd-finder-lab";
import { BiaTimeLab } from "./bia-time-lab";
import { AleCalculator } from "./ale-calculator";
import { IrPhaseQuiz } from "./ir-phase-quiz";
import { CalcDrill } from "./calc-drill";
import { WriteQA, Pt } from "./write-qa";
import { SeverityLadder } from "./severity-ladder";
import { PriorityScoreLab } from "./priority-score-lab";
import { BudgetMixLab } from "./budget-mix-lab";
import { SqlExercise, SqlTables, SqlScript, SqlProgress } from "./sql-practice";
import { CommandSortQuiz } from "./command-sort-quiz";
import { Ipv6Lab } from "./ipv6-lab";
import { Eui64Lab } from "./eui64-lab";
import { RaOptionLab } from "./ra-option-lab";
import { Ipv6SubnetLab } from "./ipv6-subnet-lab";
import { BaselineLab } from "./baseline-lab";
import { TrendSortQuiz } from "./trend-sort-quiz";
import { AddressingLab } from "./addressing-lab";
import { AddressingQuiz } from "./addressing-quiz";
import { SeqAckLab } from "./seqack-lab";
import { BinaryLab } from "./binary-lab";
import { MaskSizeLab } from "./mask-size-lab";
import { TxnSortQuiz } from "./txn-sort-quiz";
import { WalLab } from "./wal-lab";
import { RecoveryLab } from "./recovery-lab";
import { StatefulLab } from "./stateful-lab";
import { VpnModeLab } from "./vpn-mode-lab";
import { L3SortQuiz } from "./l3-sort-quiz";
import { L4SortQuiz } from "./l4-sort-quiz";
import { CipherLab } from "./cipher-lab";
import { KeyCountLab } from "./key-count-lab";
import { KeyStrengthLab } from "./key-strength-lab";
import { HashLab, ChainLab } from "./hash-lab";
import { TlsLab } from "./tls-lab";
import { L5SortQuiz } from "./l5-sort-quiz";
import { AssetValueLab } from "./asset-value-lab";
import { HeatMapLab } from "./heat-map-lab";
import { L6SortQuiz } from "./l6-sort-quiz";
import { CostBalanceLab } from "./cost-balance-lab";
import { OtisFlowLab, OtisStakeholderLab } from "./otis-lab";
import { CaseSortQuiz } from "./case-sort-quiz";
import { CrmRouteLab } from "./crm-lab";
import { CrmCaseLab } from "./crm-case-lab";
import { ZaraCostLab } from "./zara-lab";
import { ServiceModelLab, ElasticityLab, CloudExitLab } from "./cloud-lab";
import { WeightedOptionLab, IntegrationLayerLab, CapacityMixLab } from "./sourcing-lab";
import { HcmTcoLab } from "./hcm-tco-lab";
import { DisruptionLab, RosiLab } from "./disrupt-labs";
import { FlowEconomicsLab, LeverageLab, ExamPlanner } from "./wrapup-labs";
import { FunctionPointLab, DelphiLab, ChangeControlLab, HrbpsScopeLab, RansomLab } from "./project-labs";
import { RouteLookupLab, DistanceVectorLab, LinkStateLab } from "./routing-lab";
import { RoutingSortQuiz } from "./routing-sort-quiz";
import { RipNetworkLab, AdLab } from "./rip-lab";
import { EigrpDualLab } from "./eigrp-lab";
import { AclLab } from "./acl-lab";
import { WildcardLab } from "./wildcard-lab";
import { VlanLab } from "./vlan-lab";
import { TrunkLab } from "./trunk-lab";
import { NatLab } from "./nat-lab";
import { PrefixMatchLab } from "./prefix-lab";
import { VlsmLab, SummaryLab } from "./vlsm-lab";
import { StaticPingLab, EigrpMetricLab, InterVlanLab } from "./lab-net-labs";
import { collisionRows, collisionSvg } from "./collision-map.mjs";

// Components available inside .mdx notes. scripts/mdx-to-md.mjs knows how to turn
// each of them back into plain Markdown — add a case there when adding one here.

const isRelative = (u: string) => !/^(https?:|data:|\/)/i.test(u);

const CALLOUTS = {
  exam: { icon: "🎯", label: "考点" },
  tip: { icon: "💡", label: "小白理解" },
  warn: { icon: "⚠️", label: "踩坑提醒" },
  board: { icon: "✍️", label: "老师板书" },
  extra: { icon: "➕", label: "课外补充" },
  memo: { icon: "🧠", label: "记忆口诀" },
  note: { icon: "📌", label: "注意" },
  todo: { icon: "📝", label: "TODO" },
  biz: { icon: "💼", label: "业务视角" },
} as const;
type CalloutType = keyof typeof CALLOUTS;

export function Callout({ type = "note", title, children }: { type?: CalloutType; title?: string; children: ReactNode }) {
  const c = CALLOUTS[type] ?? CALLOUTS.note;
  return (
    <aside className={`callout callout-${type}`}>
      <p className="callout-title">
        <span aria-hidden>{c.icon}</span> {title ?? c.label}
      </p>
      <div className="callout-body">{children}</div>
    </aside>
  );
}

function makeFigure(assetBase: string) {
  return function Figure({
    src,
    alt,
    caption,
    source,
    board,
  }: {
    src: string;
    alt?: string;
    caption?: ReactNode;
    source?: string;
    board?: boolean;
  }) {
    const url = isRelative(src) ? encodeURI(assetBase + src) : src;
    return (
      <figure className={board ? "fig fig-board" : "fig"}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={url} alt={alt ?? (typeof caption === "string" ? caption : "")} loading="lazy" decoding="async" />
        {(caption || source) && (
          <figcaption>
            {caption}
            {source && <span className="fig-source">{source}</span>}
          </figcaption>
        )}
      </figure>
    );
  };
}

export function QA({ q, children }: { q: string; children: ReactNode }) {
  return (
    <details className="qa">
      <summary>{q}</summary>
      <div className="qa-body">{children}</div>
    </details>
  );
}

export function LayerStack() {
  const cell = (row: number, col: number, extra?: string) => ({ gridRow: extra ?? String(row), gridColumn: String(col) });
  const heads = ["#", "OSI 层", "做什么", "PDU", "典型设备", "TCP/IP"];
  return (
    <div className="layer-stack-wrap">
      <div className="layer-stack" role="table" aria-label="OSI 7 layers">
        {heads.map((h, c) => (
          <span key={h} className="ls-head" role="columnheader" style={cell(1, c + 1)}>
            {h}
          </span>
        ))}
        {osi.map((l, i) => {
          const row = i + 2;
          const prev = osi[i - 1];
          const span = osi.filter((x) => x.tcpip === l.tcpip).length;
          return [
            <span key={`${l.n}n`} className={`ls-n ls-l${l.n}`} style={cell(row, 1)}>{l.n}</span>,
            <span key={`${l.n}name`} className={`ls-l${l.n}`} style={cell(row, 2)}>
              <b>{l.en}</b>
              <small>{l.zh}</small>
            </span>,
            <span key={`${l.n}role`} className={`ls-l${l.n}`} style={cell(row, 3)}>
              {l.roleZh}
              <small>{l.examples}</small>
            </span>,
            <span key={`${l.n}pdu`} className={`ls-pdu ls-l${l.n}`} style={cell(row, 4)}>{l.pdu}</span>,
            <span key={`${l.n}dev`} className={`ls-dev ls-l${l.n}`} style={cell(row, 5)}>{l.devices}</span>,
            !prev || prev.tcpip !== l.tcpip ? (
              <span key={`${l.n}tcp`} className="ls-tcpip" style={cell(row, 6, `${row} / span ${span}`)}>
                {l.tcpip}
              </span>
            ) : null,
          ];
        })}
      </div>
    </div>
  );
}

export function CollisionMap() {
  return (
    <figure className="collision-map">
      <div className="cm-svg" dangerouslySetInnerHTML={{ __html: collisionSvg }} />
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>标记</th>
              <th>冲突在哪里发生（Hub）</th>
              <th>交换机怎么防</th>
              <th>位置</th>
            </tr>
          </thead>
          <tbody>
            {collisionRows.map((r) => (
              <tr key={r.mark}>
                <td>
                  <b>{r.mark}</b>
                </td>
                <td>{r.where}</td>
                <td>{r.fix}</td>
                <td className="whitespace-nowrap">{r.place}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

// A query result folded away under its SQL: try it in SQL Developer first, open to check.
export function Result({ label = "看结果", children }: { label?: string; children: ReactNode }) {
  return (
    <details className="sqr">
      <summary>{label}</summary>
      <div className="sqr-body">{children}</div>
    </details>
  );
}

// Inline highlight for reading exam prompts: e = entity, a = attribute, v = verb (relationship), c = cardinality word.
export function Mk({ t, children }: { t: "e" | "a" | "v" | "c"; children: ReactNode }) {
  return <span className={`mk mk-${t}`}>{children}</span>;
}

export function noteComponents(assetBase: string) {
  return { Callout, Figure: makeFigure(assetBase), QA, LayerStack, SwitchLab, FcsDemo, CollisionMap, IpAnalyzer, Mk, MCQ: assetBase.includes("isom-6200/exams/final-") ? FinalMCQ : MCQ, LayerQuiz, RelAlgebraLab, BufferPoolLab, EerConstraintLab, HierarchyExplorer, FairCalculator, ControlRoiCalculator, InsuranceCalculator, SynFloodLab, PkiTrustLab, RiskAssessmentLab, PmrQuiz, CardinalityLab, NormalizationLab, ThreatActorQuiz, FirewallRuleLab, VendorTierCalculator, TcpHandshakeLab, WindowLab, PortLab, SubnetLab, SubnetPlanner, SqlPipelineLab, JoinLab, GrantLab, NormalizeWalkthrough, FdFinderLab, BiaTimeLab, AleCalculator, IrPhaseQuiz, CalcDrill, WriteQA, Pt, SeverityLadder, PriorityScoreLab, BudgetMixLab, SqlExercise, SqlTables, SqlScript, SqlProgress, CommandSortQuiz, Result, Ipv6Lab, Eui64Lab, RaOptionLab, Ipv6SubnetLab, BaselineLab, TrendSortQuiz, AddressingLab, AddressingQuiz, SeqAckLab, TxnSortQuiz, WalLab, RecoveryLab, BinaryLab, MaskSizeLab, StatefulLab, VpnModeLab, L3SortQuiz, L4SortQuiz, CipherLab, KeyCountLab, KeyStrengthLab, HashLab, ChainLab, TlsLab, L5SortQuiz, AssetValueLab, HeatMapLab, L6SortQuiz, CostBalanceLab, OtisFlowLab, OtisStakeholderLab, CaseSortQuiz, CrmRouteLab, CrmCaseLab, ZaraCostLab, ServiceModelLab, ElasticityLab, CloudExitLab, WeightedOptionLab, IntegrationLayerLab, CapacityMixLab, HcmTcoLab, DisruptionLab, RosiLab, FlowEconomicsLab, LeverageLab, ExamPlanner, FunctionPointLab, DelphiLab, ChangeControlLab, HrbpsScopeLab, RansomLab, RouteLookupLab, DistanceVectorLab, LinkStateLab, RoutingSortQuiz, RipNetworkLab, AdLab, EigrpDualLab, AclLab, WildcardLab, VlanLab, TrunkLab, NatLab, PrefixMatchLab, VlsmLab, SummaryLab, StaticPingLab, EigrpMetricLab, InterVlanLab, PyObjectLab, TriageLab, OverfitLab, PyIntroSortQuiz, CodeTrace, FStringLab, BranchLab, SliceLab, NestedPathLab, TemperatureLab, PyNotebookSortQuiz, AiFlowLab, LoopLab, PilotEvidenceLab, GovSortQuiz, CopyTraceLab, PermissionGateLab, SubgroupGapLab, PrivacySortQuiz, DataQualityLab, AccuracyTrapLab, ChangeImpactLab, LifecycleSortQuiz, TrainingEvidenceLab, ServiceGateLab, MemoryGovernanceLab, Lec4SortQuiz, AlderGateLab, GroupScoreLab, RestartCheckLab, Lec5SortQuiz, SampleDesignLab, SampleCheckLab, RouteOutcomeLab, ClaimEvidenceLab, Lec6SortQuiz, DataProfileLab, ExportReconcileLab, GroupBreakdownLab, FindingBuilderLab, ActionClosureLab, FinalSortQuiz, RateLab, FinalNav, QuestionBank6200, AaiaPractice, MockExam, TemplateCloze };
}
