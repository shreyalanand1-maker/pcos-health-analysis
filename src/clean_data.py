"""Create the cleaned analytic dataset for the PCOS analysis.

The raw NSFG file is kept unchanged. This script filters to the analysis
population, keeps the planned variables, and creates a binary PCOS outcome for
respondents with a definite yes/no answer.
"""

from pathlib import Path
import pandas as pd

# Shared list of raw NSFG columns planned for the PCOS analysis.
from config import ANALYSIS_COLUMNS

PROJECT_ROOT = Path(__file__).resolve().parents[1]
RAW_DATA_PATH = (
    PROJECT_ROOT
    / "data/raw/NSFG-2022-2023-FemRespPUFData/NSFG_2022_2023_FemRespPUFData.csv"
)
PROCESSED_DIR = PROJECT_ROOT / "data/processed"
CLEAN_DATA_PATH = PROCESSED_DIR / "pcos_analysis_clean.csv"


def recode_pcos_outcome(pcos: pd.Series) -> pd.Series:
    """Return binary PCOS outcome: 1=yes, 0=no, missing=unknown/refused/missing."""
    return pcos.map({1.0: 1, 5.0: 0}).astype("Int64")


def main() -> None:
    """Build and save the cleaned PCOS analytic file."""
    if not RAW_DATA_PATH.exists():
        raise FileNotFoundError(
            f"Download and extract the official female respondent CSV to {RAW_DATA_PATH}"
        )

    raw_data = pd.read_csv(RAW_DATA_PATH, low_memory=False)
    missing_columns = sorted(set(ANALYSIS_COLUMNS) - set(raw_data.columns))
    if missing_columns:
        raise ValueError(f"Raw data is missing expected columns: {missing_columns}")

    analysis_data = raw_data.loc[
        raw_data["AGER"].between(20, 49), ANALYSIS_COLUMNS
    ].copy()
    analysis_data["pcos_diagnosis"] = recode_pcos_outcome(analysis_data["PCOS"])

    outcome_missing_count = analysis_data["pcos_diagnosis"].isna().sum()
    complete_outcome_data = analysis_data.dropna(subset=["pcos_diagnosis"]).copy()

    PROCESSED_DIR.mkdir(parents=True, exist_ok=True)
    complete_outcome_data.to_csv(CLEAN_DATA_PATH, index=False)

    print("*********************************************************")
    print(f"Raw analysis rows, ages 20-49: {len(analysis_data):,}")
    print(f"Rows with unknown/refused/missing PCOS outcome: {outcome_missing_count:,}")
    print(f"Clean rows with yes/no PCOS outcome: {len(complete_outcome_data):,}")
    print("\nClean binary PCOS outcome frequencies:")
    print(complete_outcome_data["pcos_diagnosis"].value_counts().sort_index())
    print(f"\nSaved clean analysis file to: {CLEAN_DATA_PATH}")
    print("*********************************************************")


if __name__ == "__main__":
    main()
