// Clearinghouse/calibration/calibrateGameDifficulty.ts generates this module.
import { GAME_DIFFICULTY_THRESHOLDS } from "./gameDifficultyThresholds";
import { GameDifficulty, SUDOKU_GAME_DIFFICULTIES } from "./Types";

/**
 * Maps a finite V4 default raw score to a corpus-calibrated label.
 * Thresholds are inclusive lower bounds; ties always share a label.
 * Calibrated on original 9x9 puzzles, not other sizes or tuned raw scores.
 * Zero is classified normally, including when produced by a completed board.
 */
export function getGameDifficulty(rawDifficulty: number): GameDifficulty {
  for (const [index, threshold] of GAME_DIFFICULTY_THRESHOLDS.entries()) {
    if (rawDifficulty < threshold) {
      return SUDOKU_GAME_DIFFICULTIES[index];
    }
  }

  // Scores at or above the highest threshold get the hardest label.
  return SUDOKU_GAME_DIFFICULTIES[SUDOKU_GAME_DIFFICULTIES.length - 1];
}
