"""Validate the raw NSFG female respondent dataset for the PCOS analysis.

This script performs the first project checks before cleaning or modeling:
it confirms that the raw data file is available, verifies that the planned
analysis columns exist, filters to the target age range, checks respondent
ID uniqueness, and prints the unweighted PCOS response frequencies.
"""

from pathlib import Path
import pandas as pd

PROJECT_ROOT = Path(__file__).resolve().parents[1]
DATA_PATH = PROJECT_ROOT / "data/raw/NSFG-2022-2023-FemRespPUFData/NSFG_2022_2023_FemRespPUFData.csv"

"""
CORE_COLUMNS is the checklist of dataset fields this script expects to find before doing the PCOS analysis. So CORE_COLUMNS is the list of main columns that will be used for analysis.
"""
CORE_COLUMNS = [
    "CaseID",
    "AGER",
    "PCOS",
    "HISPRACE2",
    "HIEDUC",
    "POVERTY",
    "CURR_INS",
    "MED_COST",
    "BMIcat",
    "DIABETES",
    "GESTDIAB",
    "OVUPROB",
    "MENSREG",
    "MENARCHE",
    "INFERT",
    "FECUND",
    "HLPPRG",
    "PARITY",
    "WGT2022_2023",
    "VEST",
    "VECL",
]


def main() -> None:
    """Run the raw data validation checks for the PCOS analysis."""
    if not DATA_PATH.exists():
        raise FileNotFoundError(
            f"Download and extract the official female respondent CSV to {DATA_PATH}"
        )

    pcos_data = pd.read_csv(DATA_PATH, low_memory=False)
    missing_columns = sorted(set(CORE_COLUMNS) - set(pcos_data.columns))
    women_20_49 = pcos_data.loc[pcos_data["AGER"].between(20, 49)].copy()

    print("*********************************************************")
    print(f"Raw shape (rows/cols): {pcos_data.shape}")
    print(f"Women ages 20–49: {len(women_20_49):,} (CDC benchmark: 4,856)")
    print(f"Duplicate CaseID values: {pcos_data['CaseID'].duplicated().sum():,}")
    print(f"Missing expected columns: {missing_columns or 'None'}")

    print("\nUnweighted PCOS response frequencies, ages 20–49:")
    print(women_20_49["PCOS"].value_counts(dropna=False).sort_index())
    # PCOS response codes:
    # 1.0 = Yes, respondent reported that a healthcare provider had told her she had PCOS
    # 5.0 = No, respondent did not report a PCOS diagnosis
    # 8.0 = Don't know
    # 9.0 = Refused to answer
    # NaN = Missing/not recorded

    if len(women_20_49) != 4_856:
        print("\nWARNING: analytic sample does not match the published CDC benchmark.")
    print("*********************************************************")


if __name__ == "__main__":
    main()
