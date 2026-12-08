# Abdullah Alhaddad | Data Analyst Portfolio

Live site: <https://alhaddad-a.vercel.app>

I'm a data analyst based in Ankara, Türkiye. I take a business question, clean and check the data behind it, and explain what it shows in a report or a short memo a manager can act on. This repository holds the code for my portfolio website.

## Projects on the site

| # | Project | Tools | What it shows |
|---|---|---|---|
| 1 | [Hospital Operations Analytics](https://alhaddad-a.vercel.app/projects/hospital-operations-analytics/) | Power BI, Power Query, DAX | NHS England data for 118 acute trusts: 12-hour waits for a bed rose 7.3% while A&E demand rose 2.2%, and discharge slowed |
| 2 | [Harborview Bank Analysis](https://alhaddad-a.vercel.app/projects/harborview-bank-analysis/) | Power BI, Power Query, DAX | A fee rise added income, but credit losses in one region turned the bank's 2025 result negative |
| 3 | [Healthcare Lakehouse](https://alhaddad-a.vercel.app/projects/healthcare-lakehouse/) | Databricks, PySpark, Delta Lake | Five years of admission and billing files validated and turned into KPI tables |
| 4 | [SQL Server Data Warehouse](https://alhaddad-a.vercel.app/projects/sql-data-warehouse/) | SQL Server, T-SQL | CRM and ERP exports merged into a tested star schema |
| 5 | [Databricks Medallion Pipeline](https://alhaddad-a.vercel.app/projects/databricks-medallion-pipeline/) | Databricks, PySpark, Unity Catalog | The same CRM and ERP integration rebuilt as a lakehouse |

Each case study covers the question, the findings, how the data was cleaned and modelled, and how the results were checked. The [Investigations](https://alhaddad-a.vercel.app/investigations/) page lists the real data problems found in these projects, each with the evidence, the fix and how it was verified.

## How the site is built

- A static site: every page is plain HTML, so it loads fast and search engines can read it without running JavaScript.
- `build.py` (Python, standard library only) holds the content and generates every page into `public/`.
- `content/register.json` holds the data-problem register used by the Investigations pages.
- Hosted on Vercel, which redeploys on every push to this repository.

```
build.py               site content and page generation
content/register.json  data problems found in the projects
public/                the generated website
vercel.json            hosting settings and security headers
```

## Run it locally

```
python build.py
cd public
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Contact

- Email: alhaddad.a.hani@gmail.com
- LinkedIn: <https://www.linkedin.com/in/abdullah-alhaddad-76a101344/>
- GitHub: <https://github.com/alhaddad-a>
