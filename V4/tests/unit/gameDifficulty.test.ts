import { SUDOKU_GAME_DIFFICULTIES } from "../../Types";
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
  it("has one threshold between each pair of labels", () => {
    expect(GAME_DIFFICULTY_THRESHOLDS).toHaveLength(SUDOKU_GAME_DIFFICULTIES.length - 1);
  });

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
