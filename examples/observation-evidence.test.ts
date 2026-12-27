// 合成协议假设每次触发有可信序号，周期标识在同一来源下唯一绑定一次任务。
// 只检验观测归属，不连接设备，不授予写入或放行权限。
import assert from "node:assert/strict";
import test from "node:test";

type Observation = {
  source: string;
  cycle: string | null;
  sequence: number;
  value: string | null; // null 表示此位置没有有效读数
};

// 按预期位置取证，不按报文到达次序填充。相同重传只保留一个结果。
function readPosition(events: Observation[], source: string, cycle: string, sequence: number) {
  const values = new Set(events
    .filter(e => e.source === source && e.cycle === cycle && e.sequence === sequence)
    .map(e => e.value));
  return values.size === 1 ? [...values][0] : null;
}

const first: Observation = { source: "A", cycle: "new", sequence: 1, value: "empty" };

test("同轮重传不能满足连续两轮未检出，其他来源也不能补足", () => {
  const second = { ...first, sequence: 2 };
  const events = [first, first, { ...second, source: "B" }];
  const bothEmpty = () => [1, 2].every(n => readPosition(events, "A", "new", n) === "empty");
  assert.equal(bothEmpty(), false);
  events.push(second);
  assert.equal(bothEmpty(), true);
});

test("旧周期与归属不明的回调不能确认当前周期，即使序号相同", () => {
  const ack = { ...first, value: "confirmed" };
  const events = [{ ...ack, cycle: "old" }, { ...ack, cycle: null }];
  assert.equal(readPosition(events, "A", "new", 1), null);
  assert.equal(readPosition([...events, ack], "A", "new", 1), "confirmed");
});

test("缺帧、坏帧或同序号冲突均不挪用后续位置", () => {
  const a = { ...first, value: "007" };
  const c = { ...first, sequence: 3, value: "7" };
  const b = { ...first, sequence: 2 };
  for (const middle of [[], [{ ...b, value: null }], [b, { ...b, value: "occupied" }]]) {
    const events = [c, ...middle, a];
    assert.deepEqual([1, 2, 3].map(n => readPosition(events, "A", "new", n)), ["007", null, "7"]);
  }
});

test("文本长码回放保留末位差异，同码不同序号仍是两次观测", () => {
  const codes = ["9007199254740992", "9007199254740993", "9007199254740993"];
  const events = codes.map((value, i) => ({ ...first, sequence: i + 1, value }));
  const replay: Observation[] = JSON.parse(JSON.stringify(events));
  assert.deepEqual([1, 2, 3].map(n => readPosition(replay, "A", "new", n)), codes);
});
