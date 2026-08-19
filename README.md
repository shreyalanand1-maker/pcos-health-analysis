# PCOS Patterns and Care Gaps in U.S. Women

Two-week health data analysis project using the 2022–2023 National Survey of Family Growth (NSFG) Female Respondent Public-Use File.

## Research objective

Estimate the prevalence of self-reported prior PCOS diagnosis among U.S. women ages 20–49 and examine its association with demographic, socioeconomic, metabolic, reproductive, and healthcare-access characteristics.

The outcome is a reported prior diagnosis (`PCOS`), not a clinical diagnosis. All population estimates must use `WGT2022_2023`, `VEST`, and `VECL` to account for the complex survey design.

## Data source

National Center for Health Statistics, National Survey of Family Growth, 2022–2023.

- Landing page: https://www.cdc.gov/nchs/nsfg/nsfg-2022-2023-puf.htm
- Female respondent ZIP: https://ftp.cdc.gov/pub/Health_Statistics/NCHS/NSFG/NSFG-2022-2023-FemRespPUFData.zip
- File index: https://www.cdc.gov/nchs/data/nsfg/fileindex/2022-2023-NSFG-FileIndex-FemRespPUF.pdf
- User guide: https://www.cdc.gov/nchs/data/nsfg/guidefaqs/NSFG-2022-2023-UsersGuide-revJuly2025.pdf
- CDC benchmark report: https://www.cdc.gov/nchs/data/hestat/hestat121.pdf

Place the extracted `2022_2023_FemRespData.csv` file in `data/raw/`. Raw data are intentionally excluded from version control.

## Structure

```text
pcos-health-analysis/
├── data/
│   └── raw/
├── frontend/
│   ├── index.html
│   ├── script.js
│   └── styles.css
├── src/
│   ├── clean_data.py
│   ├── config.py
│   └── inspect_data.py
├── .gitignore
├── README.md
├── requirements.txt
└── variable_dictionary.csv
```

## Reproducibility

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python src/inspect_data.py
python src/clean_data.py
```

## Required reporting language

Use “associated with” rather than causal language. Describe the outcome as “reported prior PCOS diagnosis.” Do not present the predictive model as a diagnostic tool.
