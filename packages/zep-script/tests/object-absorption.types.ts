import "../index";
import type { ScriptPlayer, ObjectAbsorptionOptions } from "../index";

declare const player: ScriptPlayer;
const options: ObjectAbsorptionOptions = { durationMs: 300 };
const shared: boolean = ScriptMap.absorbObjectWithKey("coin", player.id, options);
const personal: boolean = player.absorbIndividualObject("coin");
// @ts-expect-error duration is a number, not a time string
player.absorbIndividualObject("coin", { durationMs: "300ms" });
// @ts-expect-error typo must not silently become the default duration
ScriptMap.absorbObjectWithKey("coin", player.id, { duration: 300 });
// @ts-expect-error target must be a player id
ScriptMap.absorbObjectWithKey("coin", 123);
void shared;
void personal;
