import { getGameDifficulty } from "../../gameDifficulty";
import { GAME_DIFFICULTY_THRESHOLDS } from "../../gameDifficultyThresholds";

const transitions = [
  ["novice", "amateur"],
  ["amateur", "layman"],
  ["layman", "trainee"],
  ["trainee", "protege"],
  ["protege", "professional"],
  ["professional", "pundit"],
  ["pundit", "master"],
  ["master", "grandmaster"],
] as const;

describe("getGameDifficulty", () => {
  transitions.forEach(([below, at], index) => {
    it(`advances from ${below} to ${at} at its inclusive threshold`, () => {
      const threshold = GAME_DIFFICULTY_THRESHOLDS[index];
      expect(getGameDifficulty(threshold - 0.5)).toBe(below);
      expect(getGameDifficulty(threshold)).toBe(at);
    });
  });

  it("assigns scores outside the thresholds to the outermost labels", () => {
    expect(getGameDifficulty(-Number.MAX_VALUE)).toBe("novice");
    expect(getGameDifficulty(Number.MAX_VALUE)).toBe("grandmaster");
  });
});
