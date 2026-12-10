# Comedogenic Ingredients Dataset (0–5 Scale)

A machine-readable list of **261 cosmetic ingredients** with their comedogenic rating on the classic 0–5 scale, the INCI name, common aliases, an ingredient category, and a short note explaining the rating.

Maintained as the rule base behind [ClearPoreCheck](https://clearporecheck.com) — a free, brand-independent pore-clogging ingredient checker.

## Files

| File | What it is |
|---|---|
| `comedogenic-ingredients.json` | Canonical dataset: metadata, sources, and the ingredient array |
| `comedogenic-ingredients.csv` | Same data flattened for spreadsheets / R / pandas |

## Schema

```json
{
  "meta": { "version": "2026.12", "sources": [...], "note": "..." },
  "ingredients": [
    {
      "inci": "Isopropyl Myristate",
      "rating": 5,
      "category": "Esters",
      "aliases": ["IPM"],
      "note": "Penetrating emollient ester rated 5/5 in classic Fulton comedogenicity testing..."
    }
  ]
}
```

| Field | Type | Meaning |
|---|---|---|
| `inci` | string | INCI name as it appears on a label |
| `rating` | integer 0–5 | 0 = non-comedogenic, 1–2 = low/moderate (position dependent), 3–5 = high pore-clogging potential |
| `category` | string | Chemical class (esters, fatty alcohols, silicones, …) |
| `aliases` | string[] | Common trade names / abbreviations found on labels |
| `note` | string | Why the ingredient carries that rating |

## The one thing to understand before using this

**A rating without formula position is misleading.**

The same ingredient behaves differently at 30% and at 0.5%. ClearPoreCheck weights every rating by where the ingredient sits in the INCI list — Top 5 ≈ 1.0×, mid-list ≈ 0.72×, trace below the 1% line ≈ 0.45×. If you consume this dataset, use the `rating` as an input to your own weighting, not as a verdict.

## Sources

The ratings follow the 0–5 comedogenic scale established in the dermatology literature and clinical/acne-safe esthetician practice:

- Fulton JE Jr. *Comedogenicity and irritancy of commonly used ingredients in skin care products.* J Soc Cosmet Chem, 1989.
- Kligman AM & Mills OH. *Acne cosmetica.* Arch Dermatol, 1972.
- Acne-safe esthetician consensus (clinical comedogenic databases).

Where the literature is thin or inconsistent, the note says so instead of inventing precision.

## What this dataset is not

- Not medical advice.
- Not a complete INCI database — it covers ingredients with a published comedogenic rating, not every cosmetic raw material.
- Not affiliated with any skincare brand. No brand pays for a rating here, and none is excluded because of one.

## Citing this dataset

Campaigns, blog posts, Reddit answers and research notes are welcome to cite it. Plain text:

> ClearPoreCheck. *Comedogenic Ingredients Dataset (0–5 Scale)*, version 2026.12. https://github.com/icecream100/comedogenic-ingredients

BibTeX:

```bibtex
@misc{clearporecheck_comedogenic_2026,
  title        = {Comedogenic Ingredients Dataset (0--5 Scale)},
  author       = {{ClearPoreCheck}},
  year         = {2026},
  version      = {2026.12},
  howpublished = {\url{https://github.com/icecream100/comedogenic-ingredients}},
  note         = {261 cosmetic ingredients, MIT licensed}
}
```

## Contributing

Corrections are welcome, especially where a rating is contested in the literature. Open an issue with the ingredient, the rating you believe is correct, and a source. Ratings change only with a citation.

## License

MIT — see [LICENSE](LICENSE). Attribution appreciated but not required: a link to https://clearporecheck.com is enough.
