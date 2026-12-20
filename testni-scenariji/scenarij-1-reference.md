# Use Mountain Rain as a commission reference

**Test ID** VCS-01

**Author** Jovan Milićević

## Purpose

Check that filtering the portfolio shows the right pictures and that the commission form keeps the picture I picked along with its service.

## Before the test

Open [the home page](../site/index.html) locally as described in the [README](../README.md). Select **Portfolio** in the top menu. Make sure **All work** is selected and all five pictures are visible. Use a desktop browser with JavaScript enabled.

## Steps

1. Click **Abstract Landscape** above the pictures. Check which pictures are left.
2. Click the **Mountain Rain** picture itself. Check the title and artist in the popup.
3. Click **Use as reference** inside the popup. Leave both dropdowns on the commission page as they are.

## Expected result

| Step | What should appear |
| --- | --- |
| 1 | Only **Red Fuji** and **Mountain Rain** are visible. **Abstract Landscape** is selected. |
| 2 | The popup shows **Mountain Rain** by **Katsushika Hokusai** and a larger view of the same picture. |
| 3 | The commission page shows the Mountain Rain picture. **Change reference** is set to **Mountain Rain** and **Service** is set to **Abstract Landscape**. |

Both pictures belong to the same service. If the form opens with Red Fuji, the test fails even though the service is correct.

[KLM estimate for VCS-01](../klm/klm-1-reference.md)
