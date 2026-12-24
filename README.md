# Subway Wind-Turbine Free-Lunch Audit

> **Why can’t cities power an entire metro station just by dropping wind turbines inside breezy subway tunnels?**

Even a stiff 5 m/s tunnel breeze holds just ~76 W/m² — at 35% turbine efficiency, 10 m² of rotors yields only ~268 W per gust (barely 4 ceiling fans!) AND adds drag onto the train’s traction bill!

- **Live interactive site:** [https://sanh2o.github.io/subway-piston-effect-wind-energy-audit/](https://sanh2o.github.io/subway-piston-effect-wind-energy-audit/)
- **Study ID:** Tier 3 `#424` · Bizarre urban, transit & megaproject thought experiments · Parent: `MumbaiRailSim`
- **Coverage:** IN, GB, JP, US

## Practical takeaway

- Always run the ½ρAv³ check on viral 'free kinetic energy' gadgets (sidewalk tiles, gym bikes, tunnel fans).
- For metros, regenerative braking recovers ~20–30% of traction energy cleanly — dwarfing tunnel turbines by orders of magnitude.

## Reproduce locally

```bash
python3 scripts/build_data.py
node --test tests/model.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

Generated numbers and commentary are written deterministically to [`results/RESULTS.md`](results/RESULTS.md) and [`results/results.csv`](results/results.csv). Zero LLM calls run in this pipeline.

## What this calculation cannot say

- Ignores pulsing duty cycle (trains only pass every 2–5 minutes, cutting time-averaged power by another 3–5×!).

## License

MIT License — see [`LICENSE`](LICENSE).
