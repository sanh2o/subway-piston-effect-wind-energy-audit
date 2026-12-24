#!/usr/bin/env python3
"""Generate web/data/study.json for subway-piston-effect-wind-energy-audit."""
from __future__ import annotations

import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"

RAW_JSON = r"""{
  "meta": {
    "num": 424,
    "slug": "subway-piston-effect-wind-energy-audit",
    "title": "Subway Wind-Turbine Free-Lunch Audit",
    "question": "Why can’t cities power an entire metro station just by dropping wind turbines inside breezy subway tunnels?",
    "parent": "MumbaiRailSim",
    "section": "W",
    "section_name": "Bizarre urban, transit & megaproject thought experiments",
    "places": [
      "IN",
      "GB",
      "JP",
      "US"
    ],
    "note": "Parameters from published literature, engineering standards, or exact math; scenario presets are illustrative."
  },
  "rho": 1.2,
  "area_m2": 10,
  "cp": 0.35,
  "speeds": [
    {
      "label": "Light platform breeze",
      "v": 2
    },
    {
      "label": "Normal piston gust",
      "v": 5
    },
    {
      "label": "Strong express tunnel",
      "v": 8
    },
    {
      "label": "Extreme jet shaft",
      "v": 12
    }
  ]
}"""


def main() -> None:
    data = json.loads(RAW_JSON)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    main()
