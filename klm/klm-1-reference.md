# KLM estimate for Mountain Rain

**Test** [VCS-01](../testni-scenariji/scenarij-1-reference.md)

**Author** Jovan Milićević

The visitor knows which picture they want and starts on **Portfolio** with **All work** selected. Their hand is already on the mouse. Timing ends when the commission form shows the selected reference and service.

## Estimated time

| Step | Operators | Response time (R) | Total |
| --- | --- | ---: | ---: |
| 1. Select Abstract Landscape | M + P + B + B + R | 0.211 s | 2.861 s |
| 2. Open Mountain Rain | M + P + B + B + R | 0.033 s | 2.683 s |
| 3. Select Use as reference in the popup | M + P + B + B + R | 0.146 s | 2.796 s |
| **Total** | **3M + 3P + 6B + 3 responses** | **0.390 s** | **8.340 s** |

I counted one decision per screen change (M, 1.35 s), moving the pointer to the target (P, 1.10 s) and pressing and releasing the mouse button (two B actions, 0.10 s each). That adds up to 2.65 s per step before the website responds. There is no typing or switching between the keyboard and mouse.

The response times are the medians of five automated runs in Chromium at 1440 × 900 using the local files. The measurement started at each click and ended after the new content had rendered, including the gallery fade in step 1. The estimate excludes reading the full description and filling in the form.

## What takes the longest?

Filtering takes the longest at 2.861 s. The biggest share of the overall time comes from deciding what to click next (4.05 s across the three steps).

I'd add a **Use as reference** button under every picture in **All work**. At the moment only the first picture has one in that view. Someone who already knows they want Mountain Rain could go straight to the form without filtering or opening the popup.
